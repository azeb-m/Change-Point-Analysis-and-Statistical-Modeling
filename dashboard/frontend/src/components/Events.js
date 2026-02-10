import React, { useEffect, useState } from "react";

export default function Events({ start, end }) {
  const [events, setEvents] = useState([]);

  useEffect(() => {
    let url = "/api/events";
    if (start && end) url += `?start=${start}&end=${end}`;

    fetch(url)
      .then((res) => res.json())
      .then((data) => setEvents(data));
  }, [start, end]);

  return (
      <div className="section-card">
    <section>
      <h3>Events</h3>
      <ul>
        {events.map((ev, i) => (
          <li key={i}>
            {ev.date}: {ev.event} (Type: {ev.type})
          </li>
        ))}
      </ul>
    </section>
    </div>
  );
}
