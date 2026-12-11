import React, { useState } from "react";
import styles from "./Sidebar.module.css";
// Import Link from the unified "react-router" package for client-side navigation
import { Link } from "react-router";

const Sidebar = ({ selectedTab, setSelectedTab }) => {
  const [dropdownOpen, setDropdownOpen] = useState(false);

  // List of sidebar navigation items. Each item defines its own route `path`
  // so <Link> can navigate to any route without hardcoded if/else checks.
  const navItems = [
    {
      id: "home",
      label: "Home",
      // Root path that renders PostList inside App's <Outlet />
      path: "/",
      icon: (
        <svg
          className={styles["sidebar-nav-icon"]}
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M3 9.5L12 3l9 6.5V20a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V9.5z" />
          <polyline points="9 22 9 12 15 12 15 22" />
        </svg>
      ),
    },
    {
      id: "Create Post",
      label: "Create Post",
      // Child route path that renders CreatePost inside App's <Outlet />
      path: "/create-post",
      icon: (
        <svg
          className={styles["sidebar-nav-icon"]}
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <line x1="12" y1="5" x2="12" y2="19" />
          <line x1="5" y1="12" x2="19" y2="12" />
        </svg>
      ),
    },
    {
      id: "about",
      label: "About",
      // Child route path that renders the dummy About page inside App's <Outlet />
      path: "/about",
      icon: (
        <svg
          className={styles["sidebar-nav-icon"]}
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <circle cx="12" cy="12" r="10" />
          <line x1="12" y1="16" x2="12" y2="12" />
          <line x1="12" y1="8" x2="12.01" y2="8" />
        </svg>
      ),
    },
    {
      id: "contact",
      label: "Contact",
      // Child route path that renders the dummy Contact page inside App's <Outlet />
      path: "/contact",
      icon: (
        <svg
          className={styles["sidebar-nav-icon"]}
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
          <polyline points="22,6 12,13 2,6" />
        </svg>
      ),
    },
  ];

  return (
    <aside className={styles.sidebar}>
      {/* Brand */}
      <a
        href="/"
        className={styles["sidebar-brand"]}
        onClick={(e) => e.preventDefault()}
      >
        <span className={styles["sidebar-brand-icon"]}>
          <svg viewBox="0 0 24 24">
            <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 17.93c-3.95-.49-7-3.85-7-7.93 0-.62.08-1.21.21-1.79L9 15v1c0 1.1.9 2 2 2v1.93zm6.9-2.54c-.26-.81-1-1.39-1.9-1.39h-1v-3c0-.55-.45-1-1-1H8v-2h2c.55 0 1-.45 1-1V7h2c1.1 0 2-.9 2-2v-.41c2.93 1.19 5 4.06 5 7.41 0 2.08-.8 3.97-2.1 5.39z" />
          </svg>
        </span>
        <span className={styles["sidebar-brand-name"]}>Socialize 2</span>
      </a>

      <hr className={styles["sidebar-divider"]} />

      {/* Navigation */}
      <ul className={styles["sidebar-nav"]}>
        {navItems.map((item) => (
          <li key={item.id} className={styles["sidebar-nav-item"]}>
            {/* Use item.path so every nav item links directly to its matching route without reloading the page */}
            <Link
              to={item.path}
              className={`${styles["sidebar-nav-link"]} ${
                selectedTab === item.id ? styles.active : ""
              }`}
              onClick={() => setSelectedTab(item.id)}
            >
              {item.icon}
              <span className={styles["sidebar-nav-label"]}>{item.label}</span>
            </Link>
          </li>
        ))}
      </ul>

      <hr className={styles["sidebar-divider"]} />

      {/* User Profile */}
      <div className={styles["sidebar-profile"]}>
        {/* Dropdown menu */}
        <div
          className={`${styles["sidebar-dropdown"]} ${
            dropdownOpen ? styles.open : ""
          }`}
        >
          <button className={styles["sidebar-dropdown-item"]}>
            <svg
              className={styles["sidebar-dropdown-icon"]}
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M12 20h9" />
              <path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4 12.5-12.5z" />
            </svg>
            New project
          </button>

          <button className={styles["sidebar-dropdown-item"]}>
            <svg
              className={styles["sidebar-dropdown-icon"]}
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <circle cx="12" cy="12" r="3" />
              <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06A1.65 1.65 0 0 0 4.68 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06A1.65 1.65 0 0 0 9 4.68a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06A1.65 1.65 0 0 0 19.4 9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z" />
            </svg>
            Settings
          </button>

          <button className={styles["sidebar-dropdown-item"]}>
            <svg
              className={styles["sidebar-dropdown-icon"]}
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
              <circle cx="12" cy="7" r="4" />
            </svg>
            Profile
          </button>

          <div className={styles["sidebar-dropdown-divider"]} />

          <button
            className={`${styles["sidebar-dropdown-item"]} ${styles.danger}`}
          >
            <svg
              className={styles["sidebar-dropdown-icon"]}
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
              <polyline points="16 17 21 12 16 7" />
              <line x1="21" y1="12" x2="9" y2="12" />
            </svg>
            Sign out
          </button>
        </div>

        {/* Profile button */}
        <button
          className={styles["sidebar-profile-btn"]}
          aria-expanded={dropdownOpen}
          onClick={() => setDropdownOpen(!dropdownOpen)}
        >
          <img
            src="https://github.com/mdo.png"
            alt="User avatar"
            className={styles["sidebar-profile-avatar"]}
          />
          <div className={styles["sidebar-profile-info"]}>
            <div className={styles["sidebar-profile-name"]}>mdo</div>
            <div className={styles["sidebar-profile-role"]}>@mdo</div>
          </div>
          <svg
            className={styles["sidebar-profile-chevron"]}
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <polyline points="18 15 12 9 6 15" />
          </svg>
        </button>
      </div>

      {/* Click-away overlay */}
      {dropdownOpen && (
        <div
          className={styles["sidebar-overlay"]}
          onClick={() => setDropdownOpen(false)}
        />
      )}
    </aside>
  );
};

export default Sidebar;
