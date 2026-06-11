import { useState } from 'react';
import logoImg from '../assets/Logo.png';
import './topnav.css';

export default function TopNav() {
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const [isDropdownActive, setIsDropdownActive] = useState(false);

  const handleMobileToggle = () => {
    setIsMobileOpen(!isMobileOpen);
  };

  const handleDropdownToggle = (e) => {
    if (window.innerWidth <= 900) {
      e.preventDefault();
      setIsDropdownActive(!isDropdownActive);
    }
  };

  return (
    <nav className="topnav-container" aria-label="Main Navigation">
      <a href="/" className="topnav-brand">
        <img src={logoImg} alt="Aspirelens Logo" className="topnav-logo-img" />
      </a>

      <button
        className={`topnav-hamburger ${isMobileOpen ? 'open' : ''}`}
        onClick={handleMobileToggle}
        aria-label="Toggle menu"
        aria-expanded={isMobileOpen}
      >
        <span></span>
        <span></span>
        <span></span>
      </button>

      <ul className={`topnav-menu ${isMobileOpen ? 'mobile-open' : ''}`}>
        <li>
          <a href="#home" className="topnav-link">Home</a>
        </li>
        <li>
          <a href="#about" className="topnav-link">About us</a>
        </li>
        <li>
          <a href="#services" className="topnav-link">Our Services</a>
        </li>
        <li className="topnav-dropdown-parent">
          <a
            href="#pages"
            className="topnav-link topnav-dropdown-trigger"
            onClick={handleDropdownToggle}
          >
            All Pages
            <svg
              className="topnav-chevron"
              width="10"
              height="6"
              viewBox="0 0 10 6"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M1 1L5 5L9 1"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </a>
          <ul className={`topnav-dropdown-menu ${isDropdownActive ? 'active' : ''}`}>
            <li className="topnav-dropdown-item">
              <a href="#portfolio">Portfolio</a>
            </li>
            <li className="topnav-dropdown-item">
              <a href="#pricing">Pricing</a>
            </li>
            <li className="topnav-dropdown-item">
              <a href="#contact">Contact</a>
            </li>
          </ul>
        </li>
        <li>
          <a href="#find-photo" className="topnav-link topnav-find-photo">
            <svg
              className="topnav-find-photo-icon"
              width="18"
              height="18"
              viewBox="0 0 20 20"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M15.8333 3.33331H4.16667C3.24619 3.33331 2.5 4.07951 2.5 4.99998V15C2.5 15.9205 3.24619 16.6666 4.16667 16.6666H15.8333C16.7538 16.6666 17.5 15.9205 17.5 15V4.99998C17.5 4.07951 16.7538 3.33331 15.8333 3.33331Z"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path
                d="M7.91667 8.74998C8.60702 8.74998 9.16667 8.19034 9.16667 7.49998C9.16667 6.80962 8.60702 6.24998 7.91667 6.24998C7.22631 6.24998 6.66667 6.80962 6.66667 7.49998C6.66667 8.19034 7.22631 8.74998 7.91667 8.74998Z"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path
                d="M17.5 12.5L13.3333 8.33331L4.16667 16.6666"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
            Find Photo
          </a>
        </li>
        <li>
          <a href="#login" className="topnav-login-btn">
            <svg
              className="topnav-login-icon"
              width="18"
              height="18"
              viewBox="0 0 18 18"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M11.25 2.25H13.5C13.9973 2.25 14.4742 2.44759 14.8258 2.79922C15.1775 3.15086 15.375 3.62772 15.375 4.125V13.875C15.375 14.3723 15.1775 14.8491 14.8258 15.2008C15.4742 15.5524 13.9973 15.75 13.5 15.75H11.25"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path
                d="M7.5 12.75L11.25 9L7.5 5.25"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path
                d="M11.25 9H2.625"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
            Login
          </a>
        </li>
      </ul>
    </nav>
  );
}
