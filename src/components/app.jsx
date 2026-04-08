import React from "react";
import Sidebar from "./components/Sidebar";
import Dashboard from "./components/Dashboard";
import "./styles/dashboard.css";

export default function App(){
  return (
    <div className="app-wrap">
      <Sidebar />
      <main className="main">
        <Dashboard />
      </main>
    </div>
  );
}
