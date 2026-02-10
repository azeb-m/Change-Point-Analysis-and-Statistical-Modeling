import React, { useEffect, useState } from "react";

export default function Analysis() {
  const [stats, setStats] = useState({});
  useEffect(() => {
    fetch("/api/analysis")
      .then((res) => res.json())
      .then((data) => setStats(data));
  }, []);

  return (
    <div className="section-card">
    
    
    <section>
      <h3>Analysis</h3>
      <ul>
        {Object.entries(stats).map(([key, value], idx) => (
          <li key={idx}>
            {key}: {value}
          </li>
        ))}
      </ul>
    </section>
    </ div>
  );
}
