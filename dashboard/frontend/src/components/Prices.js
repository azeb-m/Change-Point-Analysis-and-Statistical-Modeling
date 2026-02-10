import React, { useEffect, useState } from "react";

export default function Prices({ start, end }) {
  const [prices, setPrices] = useState([]);

  useEffect(() => {
    fetch(`/api/prices?start=${start}&end=${end}`)
      .then((res) => res.json())
      .then((data) => {
        const list = data.dates.map((d, i) => ({
          date: d,
          price: data.prices[i],
          ret: data.returns[i] || null
        }));
        setPrices(list);
      });
  }, [start, end]);

  return (
      <div className="section-card">
    <section>
      <h3>Price History</h3>
      <ul>
        {prices.map((p, idx) => (
          <li key={idx}>
            {p.date}: {p.price} {p.ret !== null && `(Return: ${p.ret.toFixed(2)})`}
          </li>
        ))}
      </ul>
    </section>
    </div>
  );
}
