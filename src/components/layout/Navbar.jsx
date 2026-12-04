import { useState, useEffect } from 'react';
import { ChevronDown, Menu, X } from 'lucide-react';
import { profile } from '../../data/profile';
import styles from './Navbar.module.css';

const navLinks = [
  {
    id: 'about',
    label: 'About',
    subLinks: [
      { id: 'about', label: 'Get to Know Me' },
      { id: 'skills', label: 'Skills' },
      { id: 'education', label: 'Academic Background' },
      { id: 'credentials', label: 'Training & Certifications' },
    ],
  },
  { id: 'projects', label: 'Projects' },
  { id: 'resume', label: 'Resume' },
  {
    id: 'contact',
    label: 'Contact',
    subLinks: [
      { id: 'contact', label: 'Get in Touch' },
      { id: 'links', label: 'Professional Links' },
    ],
  },
];

const sectionToNavLink = {
  about: 'about',
  skills: 'about',
  education: 'about',
  credentials: 'about',
  links: 'contact',
  projects: 'projects',
  resume: 'resume',
  contact: 'contact',
};

const observedSections = Object.keys(sectionToNavLink);

function scrollToSection(id) {
  const el = document.getElementById(id);
  if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('');
  const [activeAnchor, setActiveAnchor] = useState('');
  const [openDropdown, setOpenDropdown] = useState('');
  const [openMobileGroup, setOpenMobileGroup] = useState('');

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 20);
      if (window.scrollY < 50) {
        setActiveSection('');
        setActiveAnchor('');
      }
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const intersectingSections = new Set();

    const observers = observedSections.map((id) => {
      const el = document.getElementById(id);
      if (!el) return null;
      const obs = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) {
            intersectingSections.add(id);
          } else {
            intersectingSections.delete(id);
          }

          if (intersectingSections.size > 0) {
            const activeId = Array.from(intersectingSections)[intersectingSections.size - 1];
            setActiveSection(sectionToNavLink[activeId] || '');
            setActiveAnchor(activeId);
          } else {
            if (window.scrollY < 50) {
              setActiveSection('');
              setActiveAnchor('');
            }
          }
        },
        { rootMargin: '-40% 0px -55% 0px' }
      );
      obs.observe(el);
      return obs;
    });
    return () => observers.forEach((obs) => obs?.disconnect());
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [menuOpen]);

  const handleNav = (id) => {
    setMenuOpen(false);
    setOpenDropdown('');
    setOpenMobileGroup('');
    setActiveAnchor(id);
    setActiveSection(sectionToNavLink[id] || '');
    scrollToSection(id);
  };

  return (
    <header className={`${styles.header} ${scrolled ? styles.headerScrolled : styles.headerDefault}`}>
      <div className={styles.inner}>
        <button
          className={styles.logo}
          onClick={() => {
            setMenuOpen(false);
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
        >
          {profile.brandName}
        </button>

        {/* Desktop nav */}
        <nav className={styles.desktopNav} aria-label="Main navigation">
          {navLinks.map(({ id, label, subLinks }) => (
            subLinks ? (
              <div
                key={id}
                className={styles.navGroup}
                onMouseEnter={() => setOpenDropdown(id)}
                onMouseLeave={() => setOpenDropdown('')}
              >
                <button
                  type="button"
                  onClick={() => setOpenDropdown((current) => current === id ? '' : id)}
                  className={`${styles.link} ${activeSection === id ? styles.linkActive : ''}`}
                  aria-expanded={openDropdown === id}
                >
                  <span className={styles.navLabel}>{label}</span> <ChevronDown size={14} aria-hidden="true" />
                </button>
                <div className={`${styles.dropdown} ${openDropdown === id ? styles.dropdownOpen : ''}`}>
                  {subLinks.map((subLink) => (
                    <button
                      key={subLink.id}
                      type="button"
                      onClick={() => handleNav(subLink.id)}
                      className={`${styles.dropdownLink} ${activeAnchor === subLink.id ? styles.dropdownLinkActive : ''}`}
                    >
                      <span className={styles.dropdownLabel}>{subLink.label}</span>
                    </button>
                  ))}
                </div>
              </div>
            ) : (
              <button
                key={id}
                type="button"
                onClick={() => handleNav(id)}
                className={`${styles.link} ${activeSection === id ? styles.linkActive : ''}`}
              >
                <span className={styles.navLabel}>{label}</span>
              </button>
            )
          ))}
        </nav>

        {/* Hamburger */}
        <button
          type="button"
          className={styles.menuBtn}
          onClick={() => setMenuOpen((o) => !o)}
          aria-expanded={menuOpen}
          aria-label={menuOpen ? 'Close menu' : 'Open menu'}
        >
          {menuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {/* Mobile drawer */}
      <nav className={`${styles.mobileNav} ${menuOpen ? styles.mobileNavOpen : ''}`} aria-label="Mobile navigation">
        <ul className={styles.mobileNavList}>
          {navLinks.map(({ id, label, subLinks }) => (
            <li key={id}>
              <button
                type="button"
                className={`${styles.mobileLink} ${activeSection === id ? styles.mobileLinkActive : ''}`}
                onClick={() => (subLinks ? setOpenMobileGroup((current) => current === id ? '' : id) : handleNav(id))}
                aria-expanded={subLinks ? openMobileGroup === id : undefined}
              >
                <span className={styles.mobileLabel}>{label}</span> {subLinks && <ChevronDown size={17} aria-hidden="true" />}
              </button>
              {subLinks && openMobileGroup === id && (
                <div className={styles.mobileSubLinks}>
                  {subLinks.map((subLink) => (
                    <button
                      key={subLink.id}
                      type="button"
                      className={`${styles.mobileSubLink} ${activeAnchor === subLink.id ? styles.mobileSubLinkActive : ''}`}
                      onClick={() => handleNav(subLink.id)}
                    >
                      <span className={styles.mobileSubLabel}>{subLink.label}</span>
                    </button>
                  ))}
                </div>
              )}
            </li>
          ))}
        </ul>
      </nav>

      {menuOpen && (
        <button
          type="button"
          className={styles.backdrop}
          aria-label="Close menu"
          onClick={() => setMenuOpen(false)}
        />
      )}
    </header>
  );
}

export default Navbar;
