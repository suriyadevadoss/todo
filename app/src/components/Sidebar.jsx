import React from "react";

function Sidebar() {
  return (
    <aside className="sidebar">
      <h2 className="logo">SPECTRA</h2>
      <ul>
        <li>Dashboard</li>
        <li>Analytics</li>
        <li>Contacts</li>
        <li>Mail</li>
        <li>Calendar</li>
        <li>Settings</li>
      </ul>
      <button className="logout">Log out</button>
    </aside>
  );
}

export default Sidebar;
