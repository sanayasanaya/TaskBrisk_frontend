import React, { useEffect, useState } from "react";
import { HOME_API } from "../api/api";   //  api.js se import


export default function Dashboard() {
  const [data, setData] = useState(null);

  useEffect(() => {
  const load = async () => {
    console.log("Dashboard useEffect triggered"); 
    try {
      const res = await HOME_API();
      console.log("API response:", res);          
      setData(res);
    } catch (error) {
      console.error("Dashboard API error:", error);
    }
  };

  load();
}, []);


  if (!data) return <div style={{ padding: 30 }}>Loading...</div>;

  return (
    <div>
<h1>welcome</h1> 

      {/* <TopCards cards={data.top} />

      <div className="content-card">
        <div className="chart-area">
          <ChartPanel data={data.chart} />
        </div>

        <StatsPanel items={data.stats} /> */}
     
    </div>
  );
}
