// import React, { useState, useEffect } from 'react';
// import {
//   LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid,
//   Tooltip, Legend, ResponsiveContainer, ScatterChart, Scatter
// } from 'recharts';
// import DatePicker from 'react-datepicker';
// import "react-datepicker/dist/react-datepicker.css";
// import axios from 'axios';
// import './App.css';

// function App() {
//   const [priceData, setPriceData] = useState([]);
//   const [events, setEvents] = useState([]);
//   const [changePoints, setChangePoints] = useState([]);
//   const [analysis, setAnalysis] = useState({});
//   const [correlations, setCorrelations] = useState([]);
//   const [startDate, setStartDate] = useState(new Date('2012-01-01'));
//   const [endDate, setEndDate] = useState(new Date('2022-09-30'));
//   const [selectedEvent, setSelectedEvent] = useState(null);

//   const API_BASE = 'http://localhost:5000/api';

//   useEffect(() => {
//     fetchData();
//   }, [startDate, endDate]);

//   const fetchData = async () => {
//     try {
//       const [pricesRes, eventsRes, pointsRes, analysisRes, corrRes] = await Promise.all([
//         axios.get(`${API_BASE}/prices`, {
//           params: {
//             start: startDate.toISOString().split('T')[0],
//             end: endDate.toISOString().split('T')[0]
//           }
//         }),
//         axios.get(`${API_BASE}/events`),
//         axios.get(`${API_BASE}/change_points`),
//         axios.get(`${API_BASE}/analysis`),
//         axios.get(`${API_BASE}/correlation`)
//       ]);

//       // Combine price data with events
//       const combinedData = pricesRes.data.dates.map((date, index) => ({
//         date,
//         price: pricesRes.data.prices[index],
//         return: pricesRes.data.returns ? pricesRes.data.returns[index] : 0,
//         event: eventsRes.data.find(e => e.date.split('T')[0] === date)?.event || null
//       }));

//       setPriceData(combinedData);
//       setEvents(eventsRes.data);
//       setChangePoints(pointsRes.data);
//       setAnalysis(analysisRes.data);
//       setCorrelations(corrRes.data);
//     } catch (error) {
//       console.error('Error fetching data:', error);
//     }
//   };

//   const formatDate = (date) => {
//     return date.toISOString().split('T')[0];
//   };

//   const handleEventClick = (event) => {
//     setSelectedEvent(event);
//     // Filter data around event
//     const eventDate = new Date(event.date);
//     setStartDate(new Date(eventDate.getFullYear() - 1, eventDate.getMonth(), eventDate.getDate()));
//     setEndDate(new Date(eventDate.getFullYear() + 1, eventDate.getMonth(), eventDate.getDate()));
//   };

//   return (
//     <div className="App">
//       <header className="App-header">
//         <h1>Brent Oil Prices Analysis Dashboard</h1>
//         <p>Change Point Detection and Event Impact Analysis</p>
//       </header>

//       <div className="controls">
//         <div className="date-pickers">
//           <label>Start Date:</label>
//           <DatePicker selected={startDate} onChange={setStartDate} />
//           <label>End Date:</label>
//           <DatePicker selected={endDate} onChange={setEndDate} />
//         </div>
//         {selectedEvent && (
//           <div className="selected-event">
//             <h3>Selected Event: {selectedEvent.event}</h3>
//             <p>Date: {selectedEvent.date} | Type: {selectedEvent.type}</p>
//             <button onClick={() => setSelectedEvent(null)}>Clear Selection</button>
//           </div>
//         )}
//       </div>

//       <div className="dashboard-grid">
//         {/* Price Chart */}
//         <div className="chart-container full-width">
//           <h2>Brent Oil Prices with Events and Change Points</h2>
//           <ResponsiveContainer width="100%" height={400}>
//             <LineChart data={priceData}>
//               <CartesianGrid strokeDasharray="3 3" />
//               <XAxis dataKey="date" />
//               <YAxis label={{ value: 'Price (USD)', angle: -90, position: 'insideLeft' }} />
//               <Tooltip />
//               <Legend />
//               <Line type="monotone" dataKey="price" stroke="#8884d8" name="Price" dot={false} />
//               {events.map(event => (
//                 <Line
//                   key={event.date}
//                   type="monotone"
//                   data={[{ date: event.date, price: priceData.find(d => d.date === event.date.split('T')[0])?.price }]}
//                   stroke="#ff7300"
//                   dot={{ r: 6 }}
//                   name="Event"
//                   onClick={() => handleEventClick(event)}
//                 />
//               ))}
//             </LineChart>
//           </ResponsiveContainer>
//         </div>

//         {/* Analysis Metrics */}
//         <div className="metrics">
//           <div className="metric-card">
//             <h3>Average Price</h3>
//             <p>${analysis.avg_price?.toFixed(2)}</p>
//           </div>
//           <div className="metric-card">
//             <h3>Volatility</h3>
//             <p>{analysis.volatility?.toFixed(2)}%</p>
//           </div>
//           <div className="metric-card">
//             <h3>Total Events</h3>
//             <p>{analysis.total_events}</p>
//           </div>
//           <div className="metric-card">
//             <h3>Avg Impact</h3>
//             <p>{analysis.avg_event_impact?.toFixed(1)}%</p>
//           </div>
//         </div>

//         {/* Event Impact Chart */}
//         <div className="chart-container">
//           <h2>Event Impact Analysis</h2>
//           <ResponsiveContainer width="100%" height={300}>
//             <BarChart data={correlations.slice(0, 10)}>
//               <CartesianGrid strokeDasharray="3 3" />
//               <XAxis dataKey="event" angle={-45} textAnchor="end" height={80} />
//               <YAxis label={{ value: 'Price Change (%)', angle: -90 }} />
//               <Tooltip />
//               <Bar dataKey="price_change" fill="#82ca9d" name="Price Change %" />
//             </BarChart>
//           </ResponsiveContainer>
//         </div>

//         {/* Change Points */}
//         <div className="chart-container">
//           <h2>Detected Change Points</h2>
//           <div className="change-points-list">
//             {changePoints.map((cp, index) => (
//               <div key={index} className="change-point-card">
//                 <h4>Change Point {index + 1}</h4>
//                 <p>Date: {cp.date}</p>
//                 <p>Probability: {(cp.probability * 100).toFixed(1)}%</p>
//                 <p>Price Change: {cp.price_change?.toFixed(1)}%</p>
//               </div>
//             ))}
//           </div>
//         </div>

//         {/* Events List */}
//         <div className="events-list">
//           <h2>Major Events Timeline</h2>
//           <div className="events-scroll">
//             {events.map(event => (
//               <div 
//                 key={event.date} 
//                 className={`event-item ${selectedEvent?.date === event.date ? 'selected' : ''}`}
//                 onClick={() => handleEventClick(event)}
//               >
//                 <strong>{event.date.split('T')[0]}</strong>
//                 <p>{event.event}</p>
//                 <small>Type: {event.type}</small>
//               </div>
//             ))}
//           </div>
//         </div>
//       </div>

//       <footer>
//         <p>Birhan Energies Analysis Dashboard | Data Source: Historical Brent Oil Prices</p>
//       </footer>
//     </div>
//   );
// }

// export default App;