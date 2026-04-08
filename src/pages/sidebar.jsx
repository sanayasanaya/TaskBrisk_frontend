import React from "react";
import { FaHome, FaProjectDiagram, FaTasks, FaBell, FaCalendarAlt, FaUsers, FaCog, FaUserCircle } from "react-icons/fa";

/*
 Using the uploaded image (path below) for logo.
 File path: /mnt/data/Roles in the Food Chain Website in Dark Green Brown Scrapbook Style.png
*/
const LOGO = "/mnt/data/Roles in the Food Chain Website in Dark Green Brown Scrapbook Style.png";

export default function Sidebar(){
  return (
    <aside className="sidebar">
      <div className="brand">
        <img src={LOGO} alt="TaskBrisk logo" />
        <h3>TaskBrisk</h3>
      </div>

      <nav className="navlist">
        <div className="nav-item"><span className="icon"><FaHome/></span><span className="label">Home</span></div>
        <div className="nav-item"><span className="icon"><FaProjectDiagram/></span><span className="label">Project</span></div>
        <div className="nav-item"><span className="icon"><FaTasks/></span><span className="label">My Task</span></div>
        <div className="nav-item"><span className="icon"><FaBell/></span><span className="label">Notification</span></div>
        <div className="nav-item"><span className="icon"><FaCalendarAlt/></span><span className="label">Calendar</span></div>
        <div className="nav-item"><span className="icon"><FaUsers/></span><span className="label">Connection</span></div>
      </nav>

      <div className="side-footer">
        <div className="nav-item"><span className="icon"><FaCog/></span><span className="label">Setting</span></div>
        <div className="nav-item"><span className="icon"><FaUserCircle/></span><span className="label">Profile</span></div>
      </div>
    </aside>
  );
}
