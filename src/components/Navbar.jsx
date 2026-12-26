import { useEffect, useLayoutEffect, useRef, useState } from 'react';

const links = [
  ['Home', '#home'],
  ['Services', '#services'],
  ['Our Work', '#work'],
  ['Process', '#process'],
  ['Pricing', '#pricing'],
  ['About', '#about'],
  ['Contact', '#contact'],
];

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const [indicator, setIndicator] = useState({ left: 0, width: 0 });
  const navRef = useRef(null);
  const linkRefs = useRef({});

  useEffect(() => {
    const sections = links
      .map(([, href]) => document.querySelector(href))
      .filter(Boolean);
    const observer = new IntersectionObserver(
      (entries) => {
        const visibleSection = entries.find((entry) => entry.isIntersecting);
        if (visibleSection) setActiveSection(visibleSection.target.id);
      },
      { rootMargin: '-18% 0px -72% 0px', threshold: 0 },
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  useLayoutEffect(() => {
    const activeLink = linkRefs.current[activeSection];
    const nav = navRef.current;
    if (!activeLink || !nav) return undefined;

    function updateIndicator() {
      setIndicator({ left: activeLink.offsetLeft, width: activeLink.offsetWidth });
    }

    updateIndicator();
    window.addEventListener('resize', updateIndicator);
    return () => window.removeEventListener('resize', updateIndicator);
  }, [activeSection]);

  useEffect(() => {
    function closeOnEscape(event) {
      if (event.key === 'Escape') setMenuOpen(false);
    }

    window.addEventListener('keydown', closeOnEscape);
    return () => window.removeEventListener('keydown', closeOnEscape);
  }, []);

  function closeMenu() {
    setMenuOpen(false);
  }

  return (
    <header className="site-header">
      <div className="container nav-wrap">
        <a className="brand" href="#home" aria-label="PondyByte home" onClick={closeMenu}>
          <img src="/assets/plogo.png" alt="" />
          <span>Pondy<span className="brand-accent">Byte</span><sup>®</sup></span>
        </a>
        <button
          className={`menu-toggle${menuOpen ? ' is-open' : ''}`}
          type="button"
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={menuOpen}
          aria-controls="primary-navigation"
          onClick={() => setMenuOpen((open) => !open)}
        >
          <span />
          <span />
        </button>
        <nav
          ref={navRef}
          className={`primary-nav${menuOpen ? ' is-open' : ''}`}
          id="primary-navigation"
          aria-label="Main navigation"
        >
          <span
            className="nav-indicator"
            aria-hidden="true"
            style={{ '--indicator-left': `${indicator.left}px`, '--indicator-width': `${indicator.width}px` }}
          />
          {links.map(([label, href]) => {
            const id = href.slice(1);
            return (
              <a
                href={href}
                key={href}
                ref={(element) => { linkRefs.current[id] = element; }}
                aria-current={activeSection === id ? 'location' : undefined}
                onClick={closeMenu}
              >
                {label}
              </a>
            );
          })}
          <a className="nav-cta" href="#contact" onClick={closeMenu}>
            Start a Project <span aria-hidden="true">↗</span>
          </a>
        </nav>
      </div>
    </header>
  );
}

export default Navbar;
