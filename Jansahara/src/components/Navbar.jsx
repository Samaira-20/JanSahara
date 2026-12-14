
import { useState, useEffect, useRef } from "react";

const supportLinks = [
  ["women", "Women Support"],
  ["men", "Men Support"],
  ["children", "Children Support"],
  ["elderly", "Elderly Support"],
  ["education", "Student Support"],
  ["mental", "Mental Wellbeing"],
];

const communityLinks = [
  ["donors", "Blood Donor Finder"],
  ["volunteers", "Volunteer Portal"],
  ["requests", "Help Requests"],
  ["lost", "Lost & Found"],
];

const mainLinks = [
  ["home", "Home"],
  ["nearby", "Nearby Help"],
  ["contacts", "Trusted Contacts"],
  ["incident", "Report an Incident"],
];

export default function Navbar({ page, navigate, openSOS }) {
  const [supportOpen, setSupportOpen] = useState(false);
  const [communityOpen, setCommunityOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const navbarRef = useRef(null);

  useEffect(() => {
    const handleOutsideClick = (event) => {
      if (
        navbarRef.current &&
        !event.target.closest(".nav-dropdown")
      ) {
        setSupportOpen(false);
        setCommunityOpen(false);
      }
    };

    document.addEventListener("click", handleOutsideClick);

    return () => {
      document.removeEventListener("click", handleOutsideClick);
    };
  }, []);


  const goToPage = (destination) => {
    navigate(destination);
    setSupportOpen(false);
    setCommunityOpen(false);
    setMobileOpen(false);
  };

  const supportPages = supportLinks.map(([id]) => id);
  const isSupportActive = supportPages.includes(page);
  const isCommunityActive = communityLinks.some(
    ([id]) => id === page
  );

  return (
    <header className="navbar" ref={navbarRef}>
      {/* BRAND LOGO */}
      <button
        className="brand"
        type="button"
        onClick={() => goToPage("home")}
        aria-label="JanSahara Home"
      >
        <img
          src="/jansahara-logo.png"
          alt="JanSahara Logo"
          className="brand-logo"
        />

        <span className="brand-name">
          Jan<span className="brand-highlight">Sahara</span>

          <small className="brand-tagline">
            SUPPORT · SAFETY · HOPE
          </small>
        </span>
      </button>

      {/* MOBILE MENU BUTTON */}
      <button
        type="button"
        className="mobile-menu-toggle"
        aria-label={mobileOpen ? "Close navigation" : "Open navigation"}
        aria-expanded={mobileOpen}
        onClick={() => setMobileOpen((previous) => !previous)}
      >
        {mobileOpen ? "✕" : "☰"}
      </button>

      {/* NAVIGATION */}
      <nav
        className={`nav-links ${mobileOpen ? "nav-links-open" : ""}`}
        aria-label="Main navigation"
      >
        {/* HOME */}
        <button
          type="button"
          className={`nav-link ${page === "home" ? "active" : ""}`}
          onClick={() => goToPage("home")}
          aria-current={page === "home" ? "page" : undefined}
        >
          Home
        </button>

        {/* DASHBOARD */}
        <button
          type="button"
          className={`nav-link ${page === "dashboard" ? "active" : ""}`}
          onClick={() => goToPage("dashboard")}
          aria-current={page === "dashboard" ? "page" : undefined}
        >
          Dashboard
        </button>

        {/* SUPPORT DROPDOWN */}
        <div className="nav-dropdown">
          <button
            type="button"
            className={`nav-link support-dropdown-trigger ${
              isSupportActive ? "active" : ""
            }`}
            onClick={() => {
              setSupportOpen((previous) => !previous);
              setCommunityOpen(false);
            }}
            aria-expanded={supportOpen}
            aria-haspopup="true"
          >
            Support <span aria-hidden="true">▾</span>
          </button>

          {supportOpen && (
            <div className="nav-dropdown-menu">
              <button
                type="button"
                className="nav-dropdown-item"
                onClick={() => goToPage("support")}
              >
                All Support
              </button>

              {supportLinks.map(([id, label]) => (
                <button
                  key={id}
                  type="button"
                  className={`nav-dropdown-item ${
                    page === id ? "active" : ""
                  }`}
                  onClick={() => goToPage(id)}
                  aria-current={page === id ? "page" : undefined}
                >
                  {label}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* COMMUNITY DROPDOWN */}
        <div className="nav-dropdown">
          <button
            type="button"
            className={`nav-link support-dropdown-trigger ${
              isCommunityActive ? "active" : ""
            }`}
            onClick={() => {
              setCommunityOpen((previous) => !previous);
              setSupportOpen(false);
            }}
            aria-expanded={communityOpen}
            aria-haspopup="true"
          >
            Community <span aria-hidden="true">▾</span>
          </button>

          {communityOpen && (
            <div className="nav-dropdown-menu">
              {communityLinks.map(([id, label]) => (
                <button
                  key={id}
                  type="button"
                  className={`nav-dropdown-item ${
                    page === id ? "active" : ""
                  }`}
                  onClick={() => goToPage(id)}
                  aria-current={page === id ? "page" : undefined}
                >
                  {label}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* OTHER NAVIGATION LINKS */}
        {mainLinks.slice(1).map(([id, label]) => (
          <button
            key={id}
            type="button"
            className={`nav-link ${page === id ? "active" : ""}`}
            onClick={() => goToPage(id)}
            aria-current={page === id ? "page" : undefined}
          >
            {label}
          </button>
        ))}

        {/* SOS BUTTON */}
        <button
          type="button"
          className="sos-button"
          onClick={() => {
            setMobileOpen(false);
            setSupportOpen(false);
            setCommunityOpen(false);
            openSOS();
          }}
        >
          <span aria-hidden="true">🆘</span>
          SOS Emergency
        </button>
      </nav>
    </header>
  );
}
