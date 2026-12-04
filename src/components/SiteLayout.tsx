import { useEffect, useRef, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import {
  ArrowRight,
  Clock3,
  MapPin,
  Menu,
  Phone,
  X,
} from "lucide-react";
import { business } from "../data/business";

const navigation = [
  { label: "Home", to: "/", end: true },
  { label: "Services", to: "/services" },
  { label: "Tires", to: "/tires" },
  { label: "About", to: "/about" },
  { label: "Reviews", to: "/reviews" },
  { label: "Contact", to: "/contact" },
];

export function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();
  const menuButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    setMenuOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    const updateHeader = () => setScrolled(window.scrollY > 12);
    updateHeader();
    window.addEventListener("scroll", updateHeader, { passive: true });
    return () => window.removeEventListener("scroll", updateHeader);
  }, []);

  function closeMenu() {
    setMenuOpen(false);
  }

  return (
    <>
      <div className="topline">
        <div className="site-container topline-inner">
          <span>Auto repair and tires in Rockville, Maryland</span>
          <a href={business.phoneLink}><Phone size={14} />{business.phone}</a>
        </div>
      </div>
      <header className={`site-header${scrolled ? " site-header-scrolled" : ""}`}>
        <div className="site-container header-inner">
          <Link className="brand" to="/" aria-label={`${business.name} home`} onClick={closeMenu}>
            <img src="/midway-logo.png" alt="" width="56" height="56" />
            <span>{business.name}</span>
          </Link>
          <nav aria-label="Main navigation" className="desktop-nav">
            {navigation.map((item) => (
              <NavLink
                end={item.end}
                key={item.to}
                to={item.to}
                className={({ isActive }) => `nav-link${isActive ? " nav-link-active" : ""}`}
              >
                {item.label}
              </NavLink>
            ))}
          </nav>
          <div className="header-actions">
            <a className="button button-phone" href={business.phoneLink} aria-label={`Call ${business.phone}`}>
              <Phone size={17} />
            </a>
            <Link className="button button-primary header-book" to="/appointment">
              Schedule service <ArrowRight size={16} />
            </Link>
            <button
              aria-controls="mobile-navigation"
              aria-expanded={menuOpen}
              aria-label={menuOpen ? "Close navigation" : "Open navigation"}
              className="button menu-toggle"
              onClick={() => setMenuOpen((current) => !current)}
              ref={menuButtonRef}
              type="button"
            >
              {menuOpen ? <X /> : <Menu />}
            </button>
          </div>
        </div>
        {menuOpen && (
          <nav
            aria-label="Mobile navigation"
            className="mobile-nav"
            id="mobile-navigation"
            onKeyDown={(event) => {
              if (event.key === "Escape") {
                closeMenu();
                menuButtonRef.current?.focus();
              }
            }}
          >
            {navigation.map((item) => (
              <NavLink
                end={item.end}
                key={item.to}
                onClick={closeMenu}
                to={item.to}
                className={({ isActive }) => `mobile-nav-link${isActive ? " mobile-nav-link-active" : ""}`}
              >
                {item.label}
              </NavLink>
            ))}
            <Link className="button button-primary mobile-book" onClick={closeMenu} to="/appointment">
              Schedule service <ArrowRight size={16} />
            </Link>
          </nav>
        )}
      </header>
    </>
  );
}

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="site-container footer-grid">
        <div className="footer-brand">
          <Link className="brand" to="/">
            <img src="/midway-logo.png" alt="" width="56" height="56" loading="lazy" />
            <span>{business.name}</span>
          </Link>
          <p>Auto service in Rockville, Maryland.</p>
        </div>
        <div>
          <h2>Visit</h2>
          <a className="footer-detail" href={business.mapsUrl} target="_blank" rel="noreferrer">
            <MapPin size={17} /><span>{business.address}<br />Get directions</span>
          </a>
        </div>
        <div>
          <h2>Hours</h2>
          {business.hours.map((item) => (
            <p className="footer-hours" key={item.days}>
              <Clock3 size={15} /><span>{item.days}: {item.hours}</span>
            </p>
          ))}
        </div>
        <div>
          <h2>Contact</h2>
          <a className="footer-detail" href={business.phoneLink}><Phone size={17} />{business.phone}</a>
          <a className="footer-detail" href={`mailto:${business.email}`}>{business.email}</a>
          <Link className="footer-detail" to="/appointment">Request service</Link>
        </div>
      </div>
      <div className="footer-bottom">
        <div className="site-container footer-bottom-inner">
          <span>© {new Date().getFullYear()} {business.name}</span>
          <span>Business details reflect information currently published by the shop.</span>
        </div>
      </div>
    </footer>
  );
}
