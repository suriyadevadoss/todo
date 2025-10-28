import React from "react";

function Navbar() {
  return (
    <div className="navbar">
      <h3>Overview</h3>
      <input type="text" placeholder="Search here..." />
      <img src="https://via.placeholder.com/40" alt="profile" className="avatar" />
    </div>
  );
}

export default Navbar;
