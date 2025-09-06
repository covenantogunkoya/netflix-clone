import React, { useState } from "react";
import "./Navbar.css";
import { FaBell, FaChevronDown, FaSearch, FaUser } from "react-icons/fa";

const Navbar = () => {
  const [showDropdown, setShowDropdown] = useState(false);

  return (
    <div className="navbar">
      <div className="navbar-left">
        <img 
          src="https://upload.wikimedia.org/wikipedia/commons/7/7a/Logonetflix.png" 
          alt="Netflix Logo" 
        />
        <ul>
          <li>Home</li>
          <li>TV Shows</li>
          <li>Movies</li>
          <li>New & Popular</li>
          <li>My Lists</li>
          <li>Browse by Languages</li>
        </ul>
      </div>
      <div className="navbar-right">
        <FaSearch className="icons" />
        <p>Children</p>
        <FaBell className="icons" />
        
        <div 
          className="navbar-profile"
          onMouseEnter={() => setShowDropdown(true)}
          onMouseLeave={() => setShowDropdown(false)}
        >
          <img 
            src="https://upload.wikimedia.org/wikipedia/commons/0/0b/Netflix-avatar.png" 
            alt="Profile" 
          />
          <FaChevronDown className="icons" />
          
          <div className={`dropdown ${showDropdown ? 'show' : ''}`}>
            <p>Manage Profiles</p>
            <p>Transfer Profile</p>
            <p>Account</p>
            <p>Help Center</p>
            <p>Sign Out of Netflix</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Navbar;