import React, { useEffect, useState } from "react";
import { HOME_API } from "../api/api";
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
} from "recharts";
import {
  FaHome, FaProjectDiagram, FaTasks, FaRunning, FaPlusCircle,
  FaBell, FaCalendarAlt, FaPlug, FaCog, FaUserCircle,
} from "react-icons/fa";
import "../style/dashboard.css";
import logo from "../assets/logo.png"; 


export default function Dashboard() {
  const [data, setData] = useState(null);
  const [active, setActive] = useState("Home");

  useEffect(() => {
    const load = async () => {
      try {
        const res = await HOME_API();  // HOME_API ko call karo
        console.log("API response:", res);
        if (res.ok) {
          setData(res.data);
        } else {
          console.error("API error:", res.data);
        }
      } catch (error) {
        console.error("Dashboard API error:", error);
      }
    };
    load();
  }, []);

  const navItems = [
    { label: "Home", icon: <FaHome /> },
    { label: "Project", icon: <FaProjectDiagram /> },
    { label: "My Task", icon: <FaTasks /> },
    { label: "Activity", icon: <FaRunning /> },
    { label: "Create project", icon: <FaPlusCircle /> },
    { label: "Notification", icon: <FaBell /> },
    { label: "Calendar", icon: <FaCalendarAlt /> },
    { label: "Connection", icon: <FaPlug /> },
  ];

  if (!data) {
    return (
      <div className="app-wrap">
        <aside className="sidebar">
          <div className="brand">
            <img src={logo} alt="logo" />
            <h3>TaskBrisk</h3>
          </div>
        </aside>
        <main className="main">
          <div style={{ padding: 30, fontSize: 18 }}>Loading...</div>
        </main>
      </div>
    );
  }

  return (
    <div className="app-wrap">
      {/* SIDEBAR */}
      <aside className="sidebar">
        <div className="brand">
          <img src={logo} alt="logo" />
          <h3>TaskBrisk</h3>
        </div>

        <nav className="navlist">
          {navItems.map((item) => (
            <div
              key={item.label}
              className={`nav-item ${active === item.label ? "nav-active" : ""}`}
              onClick={() => setActive(item.label)}
            >
              <span className="icon">{item.icon}</span>
              <span className="label">{item.label}</span>
            </div>
          ))}
        </nav>

        <div className="side-footer">
          <div className="nav-item">
            <FaCog className="icon" />
            <span className="label">Setting</span>
          </div>
          <div className="nav-item">
            <FaUserCircle className="icon" />
            <span className="label">Profile</span>
          </div>
        </div>
      </aside>

      {/* MAIN */}
      <main className="main">
        {/* TOP CARDS */}
        <div className="top-cards">
          {data.top.map((card) => (
            <div key={card.title} className={`card ${card.className}`}>
              <h4>{card.title}</h4>
              <div className="big">{card.value}</div>
            </div>
          ))}
        </div>

        {/* CONTENT CARD */}
        <div className="content-card">
          {/* CHART */}
          <div className="chart-area">
            <div style={{ width: "100%" }}>
              <ResponsiveContainer width="100%" height={280}>
                <BarChart data={data.chart} margin={{ top: 10, right: 10, left: -20, bottom: 5 }}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#eee" />
                  <XAxis dataKey="name" tick={{ fontSize: 12 }} axisLine={false} tickLine={false} />
                  <YAxis tick={{ fontSize: 12 }} axisLine={false} tickLine={false} />
                  <Tooltip
                    contentStyle={{ borderRadius: 10, border: "none", boxShadow: "0 4px 12px rgba(0,0,0,0.1)" }}
                  />
                  <Bar dataKey="value" fill="#7dd8e8" radius={[6, 6, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
              <p className="chart-title">Last Project Name</p>
            </div>
          </div>

          {/* STATS */}
          <div className="stats-col">
            {data.stats.map((item) => (
              <div key={item.label} className="stat-pill">
                {item.label} : {item.value}
              </div>
            ))}
          </div>
        </div>
      </main>
    </div>
  );
}