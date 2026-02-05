import pandas as pd

# Major events affecting oil prices (2012-2022)
events_data = [
    {"date": "2014-06-01", "event": "ISIS captures Mosul, Iraq instability", "type": "Conflict"},
    {"date": "2014-11-27", "event": "OPEC decides not to cut production", "type": "OPEC Decision"},
    {"date": "2015-07-14", "event": "Iran Nuclear Deal signed", "type": "Sanctions"},
    {"date": "2016-11-30", "event": "OPEC production cut agreement", "type": "OPEC Decision"},
    {"date": "2018-05-08", "event": "US withdraws from Iran Nuclear Deal", "type": "Sanctions"},
    {"date": "2019-09-14", "event": "Drone attacks on Saudi Aramco facilities", "type": "Conflict"},
    {"date": "2020-03-06", "event": "OPEC+ production cut talks collapse", "type": "OPEC Decision"},
    {"date": "2020-04-20", "event": "COVID-19 pandemic causes demand collapse", "type": "Economic"},
    {"date": "2021-11-23", "event": "US releases strategic petroleum reserves", "type": "Policy"},
    {"date": "2022-02-24", "event": "Russia invades Ukraine", "type": "Conflict"},
    {"date": "2022-03-08", "event": "US bans Russian oil imports", "type": "Sanctions"},
    {"date": "2022-10-05", "event": "OPEC+ announces production cut of 2M bpd", "type": "OPEC Decision"}
]

events_df = pd.DataFrame(events_data)
events_df.to_csv('data/events.csv', index=False)