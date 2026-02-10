import React, { useEffect, useState } from "react";

export default function ChangePoints() {
  const [points, setPoints] = useState([]);
  useEffect(() => {
    fetch("/api/change_points")
      .then((res) => res.json())
      .then((data) => setPoints(data));
  }, []);

  return (
      <div className="section-card">
    <section>
      <h3>Change Points</h3>
      <ul>
        {points.map((cp, i) => (
          <li key={i}>
            {cp.date}: Prob {cp.probability}, Δ {cp.price_change}
          </li>
        ))}
      </ul>
    </section>
    </div>
  );
}
