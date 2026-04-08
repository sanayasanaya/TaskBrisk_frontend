import React from "react";

export default function TopCards({cards}) {
  // cards = [{title, value, className}, ...]
  return (
    <div className="top-cards">
      {cards.map((c, i) => (
        <div key={i} className={`card ${c.className || ""}`}>
          <h4>{c.title}</h4>
          <div className="big">{c.value}</div>
        </div>
      ))}
    </div>
  );
}
