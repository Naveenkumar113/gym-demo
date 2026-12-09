import { useEffect, useState } from 'react';
import { Dumbbell, Menu, X, Zap } from 'lucide-react';

const NAV_ITEMS = [
  { label: 'Programs', href: '#programs' },
  { label: 'New Year Offer', href: '#new-year-offer' },
  { label: 'BMI Check', href: '#bmi-check' },
  { label: 'Plans', href: '#plans' },
  { label: 'Contact', href: '#contact' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleLinkClick = () => {
    setMenuOpen(false);
  };

  return (
    <header className={`sticky-top ip-navbar ${scrolled ? 'scrolled' : ''}`}>
      <nav className="navbar navbar-expand-lg py-2 py-lg-3" aria-label="Main navigation">
        <div className="container">
          <a
            className="navbar-brand d-flex align-items-center gap-2 text-decoration-none"
            href="#top"
            onClick={handleLinkClick}
          >
            <span className="ip-brand-mark">
              <Dumbbell size={20} strokeWidth={2.5} />
            </span>
            <span className="d-flex flex-column lh-1">
              <span className="font-display fw-bold fs-5 text-dark" style={{ fontWeight: 800 }}>
                IRONPULSE <span style={{ color: 'var(--ip-blue)' }}>CHENNAI</span>
              </span>
              <small className="text-muted fw-semibold" style={{ fontSize: '0.7rem' }}>
                Velachery • 100 Feet Road
              </small>
            </span>
          </a>

          <button
            className="navbar-toggler border-0 shadow-none p-2"
            type="button"
            aria-expanded={menuOpen}
            aria-label="Toggle navigation menu"
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            {menuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>

          <div className={`collapse navbar-collapse ${menuOpen ? 'show mt-3 mt-lg-0' : ''}`}>
            <ul className="navbar-nav mx-auto align-items-lg-center gap-lg-1 mb-3 mb-lg-0">
              {NAV_ITEMS.map((item) => (
                <li className="nav-item" key={item.href}>
                  <a
                    className="nav-link ip-nav-link"
                    href={item.href}
                    onClick={handleLinkClick}
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>

            <div className="d-flex align-items-center gap-2">
              <a
                href="#contact"
                onClick={handleLinkClick}
                className="btn btn-ip-primary btn-glow-cta d-inline-flex align-items-center gap-2 px-4 py-2"
              >
                <Zap size={16} strokeWidth={2.5} />
                <span>Book Free Trial</span>
              </a>
            </div>
          </div>
        </div>
      </nav>
    </header>
  );
}
