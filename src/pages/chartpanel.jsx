import React from "react";
import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip } from "recharts";

export default function ChartPanel({data}) {
  // data = [{name:"Total Task", value:12}, ...]
  return (
    <div style={{width:"100%", height:360}}>
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={data} margin={{ top: 20, right: 20, left: 10, bottom: 20 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="#eee"/>
          <XAxis dataKey="name" />
          <YAxis />
          <Tooltip />
          <Bar dataKey="value" fill="#63e6e7" radius={[6,6,0,0]} barSize={40}/>
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
