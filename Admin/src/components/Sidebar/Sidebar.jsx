import { useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";

import {
  FaTachometerAlt,
  FaEnvelope,
  FaComments,
  FaSignOutAlt,
  FaWpforms,
  FaBars,
  FaTimes,
  FaTools
} from "react-icons/fa";

import "./sidebar.css";

const Sidebar = () => {

  const navigate = useNavigate();
  const location = useLocation();

  const [isOpen, setIsOpen] = useState(false);

  const menuItems = [
    {
      name: "Dashboard",
      path: "/dashboard",
      icon: <FaTachometerAlt className="icon" />,
    },

    {
      name: "Talk Form",
      path: "/talk",
      icon: <FaWpforms className="icon" />,
    },

    {
      name: "Comments",
      path: "/comment",
      icon: <FaComments className="icon" />,
    },

    {
      name: "Contacts",
      path: "/contact",
      icon: <FaEnvelope className="icon" />,
    },

    {
      name: "Services",
      path: "/services",
      icon: <FaTools className="icon" />,
    },

    {
      name: "Logout",
      path: "/logout",
      icon: <FaSignOutAlt className="icon" />,
    },

  ];

  return (
    <>

      {/* MOBILE TOPBAR */}

      <div className="mobile-topbar">

        <h2 className="mobile-logo">
          Admin Panel
        </h2>

        <button
          className="menu-btn"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <FaTimes /> : <FaBars />}
        </button>

      </div>

      {/* OVERLAY */}

      {isOpen && (
        <div
          className="sidebar-overlay"
          onClick={() => setIsOpen(false)}
        ></div>
      )}

      {/* SIDEBAR */}

      <div className={`sidebar ${isOpen ? "show-sidebar" : ""}`}>

        {/* HEADER */}

        <div className="sidebar-header">
          <h2>Admin Panel</h2>
        </div>

        {/* MENU */}

        <ul className="sidebar-menu">

          {menuItems.map((item, index) => (

            <li
              key={index}
              className={
                location.pathname === item.path
                  ? "active"
                  : ""
              }
              onClick={() => {
                navigate(item.path);
                setIsOpen(false);
              }}
            >

              {item.icon}

              <span>{item.name}</span>

            </li>

          ))}

        </ul>

      </div>

    </>
  );
};

export default Sidebar;