import React, { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { ChevronDown, Menu, MessageCircle, Phone, X } from 'lucide-react';
import BrandLogo from './BrandLogo';
import { siteConfig, getWhatsAppLink } from '../config/siteConfig';
import './Header.css';

const serviceLinks = [
  { label: 'All Services', to: '/services' },
  { label: 'Massage Therapy', to: '/massage-therapy' },
  { label: 'Couple Spa', to: '/couple-spa' },
  { label: 'Body Massage', to: '/body-massage' },
  { label: 'Aromatherapy', to: '/aromatherapy' },
];

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(true);
  const [scrolled, setScrolled] = useState(false);
  const dropdownRef = useRef(null);
  const location = useLocation();

  const isHome = location.pathname === '/';
  const isTransparent = isHome && !scrolled && !menuOpen;
  const isServiceActive = serviceLinks.some((item) => item.to === location.pathname);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
    setDropdownOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    document.body.classList.toggle('menu-open', menuOpen);
    return () => document.body.classList.remove('menu-open');
  }, [menuOpen]);

  useEffect(() => {
    const handleKey = (e) => {
      if (e.key === 'Escape') {
        setMenuOpen(false);
        setDropdownOpen(false);
      }
    };
    const handleClickOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setDropdownOpen(false);
      }
    };
    document.addEventListener('keydown', handleKey);
    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('keydown', handleKey);
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  return (
    <>
      <header
        className={`site-header ${scrolled ? 'is-scrolled' : ''} ${
          isTransparent ? 'is-transparent' : 'is-solid'
        }`}
      >
        <div className="container site-header__inner">
          <Link to="/" className="site-header__logo" aria-label="Aaranya Spa Home">
            <BrandLogo variant={isTransparent ? 'light' : 'dark'} size="md" />
          </Link>

          <nav className="desktop-nav" aria-label="Main navigation">
            <NavLink to="/" end className="desktop-nav__link">
              Home
            </NavLink>
            <NavLink to="/about-us" className="desktop-nav__link">
              About
            </NavLink>

            <div
              className="desktop-nav__dropdown"
              ref={dropdownRef}
              onMouseEnter={() => setDropdownOpen(true)}
              onMouseLeave={() => setDropdownOpen(false)}
            >
              <button
                type="button"
                className={`desktop-nav__link desktop-nav__trigger ${
                  isServiceActive ? 'active' : ''
                }`}
                aria-expanded={dropdownOpen}
                aria-haspopup="true"
                onClick={() => setDropdownOpen((prev) => !prev)}
              >
                Services
                <ChevronDown
                  size={15}
                  strokeWidth={1.75}
                  className={dropdownOpen ? 'rotated' : ''}
                  aria-hidden="true"
                />
              </button>

              <div className={`dropdown-menu ${dropdownOpen ? 'is-open' : ''}`} role="menu">
                {serviceLinks.map((item) => (
                  <NavLink
                    key={item.to}
                    to={item.to}
                    role="menuitem"
                    className="dropdown-menu__item"
                    onClick={() => setDropdownOpen(false)}
                  >
                    {item.label}
                  </NavLink>
                ))}
              </div>
            </div>

            <NavLink to="/gallery" className="desktop-nav__link">
              Gallery
            </NavLink>

            <NavLink to="/contact-us" className="desktop-nav__link">
              Contact
            </NavLink>
          </nav>

          <div className="site-header__actions">
            <Link
              to="/contact-us#booking"
              className={`btn btn-sm ${isTransparent ? 'btn-light' : 'btn-primary'}`}
            >
              Book Appointment
            </Link>
          </div>

          <button
            type="button"
            className="mobile-menu-btn"
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={menuOpen}
            aria-controls="mobile-drawer"
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            {menuOpen ? <X size={24} strokeWidth={1.75} /> : <Menu size={24} strokeWidth={1.75} />}
          </button>
        </div>
      </header>

      {/* Mobile Drawer Backdrop */}
      <div
        className={`mobile-backdrop ${menuOpen ? 'is-open' : ''}`}
        aria-hidden="true"
        onClick={() => setMenuOpen(false)}
      />

      {/* Mobile Navigation Drawer (no duplicate logo inside) */}
      <aside
        id="mobile-drawer"
        className={`mobile-drawer ${menuOpen ? 'is-open' : ''}`}
        aria-label="Mobile navigation"
        aria-hidden={!menuOpen}
      >
        <div className="mobile-drawer__top">
          <span className="mobile-drawer__label">Navigation</span>
          <button
            type="button"
            className="mobile-drawer__close"
            aria-label="Close menu"
            onClick={() => setMenuOpen(false)}
          >
            <X size={22} strokeWidth={1.75} />
          </button>
        </div>

        <nav className="mobile-drawer__nav">
          <NavLink to="/" end className="mobile-drawer__link">
            Home
          </NavLink>
          <NavLink to="/about-us" className="mobile-drawer__link">
            About Us
          </NavLink>

          <div className="mobile-drawer__group">
            <button
              type="button"
              className="mobile-drawer__link mobile-drawer__toggle"
              aria-expanded={mobileServicesOpen}
              onClick={() => setMobileServicesOpen((prev) => !prev)}
            >
              <span>Our Services</span>
              <ChevronDown
                size={18}
                strokeWidth={1.75}
                className={mobileServicesOpen ? 'rotated' : ''}
              />
            </button>
            <div className={`mobile-drawer__sub ${mobileServicesOpen ? 'is-open' : ''}`}>
              {serviceLinks.map((item) => (
                <NavLink key={item.to} to={item.to} className="mobile-drawer__sublink">
                  {item.label}
                </NavLink>
              ))}
            </div>
          </div>

          <NavLink to="/gallery" className="mobile-drawer__link">
            Gallery
          </NavLink>
          <NavLink to="/contact-us" className="mobile-drawer__link">
            Contact Us
          </NavLink>
          <NavLink to="/privacy-policy" className="mobile-drawer__link mobile-drawer__link--muted">
            Privacy Policy
          </NavLink>
        </nav>

        <div className="mobile-drawer__footer">
          <Link to="/contact-us#booking" className="btn btn-primary mobile-drawer__cta">
            Book Appointment
          </Link>
          <div className="mobile-drawer__quick">
            <a href={siteConfig.phoneHref} className="mobile-drawer__quick-link">
              <Phone size={16} strokeWidth={1.75} />
              <span>{siteConfig.phoneDisplay}</span>
            </a>
            <a
              href={getWhatsAppLink(siteConfig.defaultWhatsappMessage)}
              target="_blank"
              rel="noopener noreferrer"
              className="mobile-drawer__quick-link"
            >
              <MessageCircle size={16} strokeWidth={1.75} />
              <span>WhatsApp Chat</span>
            </a>
          </div>
        </div>
      </aside>
    </>
  );
}
