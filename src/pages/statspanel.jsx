import React from "react";

export default function StatsPanel({items}) {
  // items: [{label, value}, ...]
  return (
    <div className="stats-col">
      {items.map((it, idx) => (
        <div key={idx} className="stat-pill">
          {it.label} : {it.value}
        </div>
      ))}
    </div>
  );
}
