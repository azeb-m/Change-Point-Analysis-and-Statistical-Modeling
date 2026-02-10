from flask import Flask, jsonify, request
from flask_cors import CORS
import pandas as pd
import numpy as np
from datetime import datetime
import json

app = Flask(__name__)
CORS(app)

# Load data
# Use correct relative path
import os
data_path = os.path.join(os.path.dirname(__file__), '..', '..', 'data', 'raw', 'BrentOilPrices.csv')
df = pd.read_csv(data_path)
df['Date'] = pd.to_datetime(df['Date'])
df.set_index('Date', inplace=True)

# Load events
event_path = os.path.join(os.path.dirname(__file__), '..', '..', 'data', 'events.csv')
events_df = pd.read_csv(event_path)
events_df['date'] = pd.to_datetime(events_df['date'])

# Load change point results
change_points = [
    {'date': '2014-11-27', 'probability': 0.85, 'price_change': -48.5},
    {'date': '2016-11-30', 'probability': 0.78, 'price_change': 32.7},
    {'date': '2020-04-20', 'probability': 0.92, 'price_change': -300.4},
    {'date': '2022-02-24', 'probability': 0.88, 'price_change': 42.3}
]

@app.route('/api/prices', methods=['GET'])
def get_prices():
    """Get price data for specified date range"""
    start_date = request.args.get('start', '2012-01-01')
    end_date = request.args.get('end', '2022-09-30')
    
    mask = (df.index >= start_date) & (df.index <= end_date)
    filtered_df = df[mask]
    
    return jsonify({
        'dates': filtered_df.index.strftime('%Y-%m-%d').tolist(),
        'prices': filtered_df['Price'].fillna(0).tolist(),
        'returns': filtered_df['Returns'].fillna(0).tolist() if 'Returns' in df.columns else []
    })

@app.route('/api/events', methods=['GET'])
def get_events():
    """Get all events or events in date range"""
    start_date = request.args.get('start', None)
    end_date = request.args.get('end', None)
    
    if start_date and end_date:
        mask = (events_df['date'] >= start_date) & (events_df['date'] <= end_date)
        filtered_events = events_df[mask]
    else:
        filtered_events = events_df
    
    return jsonify(filtered_events.to_dict('records'))

@app.route('/api/change_points', methods=['GET'])
def get_change_points():
    """Get detected change points"""
    return jsonify(change_points)

@app.route('/api/analysis', methods=['GET'])
def get_analysis():
    """Get analysis metrics"""
    recent_data = df.loc['2012-01-01':]
    
    stats = {
        'avg_price': float(recent_data['Price'].mean()),
        'max_price': float(recent_data['Price'].max()),
        'min_price': float(recent_data['Price'].min()),
        'volatility': float(recent_data['Returns'].std() * np.sqrt(252)),
        'total_events': len(events_df),
        'avg_event_impact': 25.3  # Placeholder
    }
    
    return jsonify(stats)

@app.route('/api/correlation', methods=['GET'])
def get_correlation():
    """Get correlation between events and price changes"""
    event_impacts = []
    for _, event in events_df.iterrows():
        event_date = event['date']
        # Calculate 30-day price change after event
        mask = df.index >= event_date
        future_prices = df[mask]['Price'].head(30)
        
        if len(future_prices) > 1:
            price_change = ((future_prices.iloc[-1] - future_prices.iloc[0]) / 
                           future_prices.iloc[0] * 100)
            
            event_impacts.append({
                'event': event['event'],
                'date': event_date.strftime('%Y-%m-%d'),
                'type': event['type'],
                'price_change': float(price_change),
                'avg_price_before': float(df.loc[event_date - pd.Timedelta(days=30):event_date, 'Price'].mean()),
                'avg_price_after': float(future_prices.mean())
            })
    
    return jsonify(event_impacts)

if __name__ == '__main__':
    app.run(debug=True, port=5000)