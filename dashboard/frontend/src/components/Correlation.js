import React, { useEffect, useState } from "react";

export default function Correlation() {
  const [impacts, setImpacts] = useState([]);

  useEffect(() => {
    fetch("/api/correlation")
      .then((res) => res.json())
      .then((data) => setImpacts(data));
  }, []);

  return (
    <div className="section-card">
    <h3>Price History</h3>

    <section>
      <h3>Event Correlations</h3>
      <ul>
        {impacts.map((ci, i) => (
          <li key={i}>
            {ci.date} — {ci.event}: Δ% {ci.price_change.toFixed(2)}
          </li>
        ))}
      </ul>
    </section>
     
  </div>
  );
}
