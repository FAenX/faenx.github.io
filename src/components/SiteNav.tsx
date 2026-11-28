import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router";
import { personPage } from "../data/searchPages";
import { CloseIcon, MenuIcon, SunIcon, MoonIcon } from "./icons";
import styles from "./SiteNav.module.css";

const navLinks = [
  { to: "/", label: "Home" },
  { to: `/${personPage.slug}/`, label: personPage.navLabel },
  { to: "/#projects", label: "Projects" },
  { to: "/#contact", label: "Contact" },
];

const anchorLinks = navLinks.filter((l) => l.to.startsWith("/#"));

export default function SiteNav() {
  const [open, setOpen] = useState(false);
  const [isDark, setIsDark] = useState(false);
  const [activeSection, setActiveSection] = useState("");
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  // Initialize theme from localStorage or system preference.
  // Key must match the inline script in index.html ('mode') to prevent
  // a flash of wrong theme on reload after toggling.
  useEffect(() => {
    const stored = localStorage.getItem("mode");
    const systemDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
    const dark = stored ? stored === "dark" : systemDark;
    setIsDark(dark);
    document.documentElement.setAttribute("data-theme", dark ? "dark" : "light");
  }, []);

  const toggleTheme = () => {
    const next = !isDark;
    setIsDark(next);
    document.documentElement.setAttribute("data-theme", next ? "dark" : "light");
    localStorage.setItem("mode", next ? "dark" : "light");
  };

  // Track scroll position for nav shadow
  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 10);
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close the mobile menu whenever the route changes.
  useEffect(() => {
    setOpen(false);
  }, [location.pathname]);

  // Scroll-spy: highlight Projects/Contact when those sections are in view (homepage only)
  useEffect(() => {
    if (location.pathname !== "/") {
      setActiveSection("");
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible?.target.id) {
          setActiveSection(visible.target.id);
        }
      },
      { threshold: [0.3, 0.6], rootMargin: "-20% 0px -60% 0px" },
    );

    anchorLinks.forEach((link) => {
      const id = link.to.slice(2); // "/#projects" → "projects"
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, [location.pathname]);

  const isActive = (to: string) => {
    if (to === "/") return location.pathname === "/" && !activeSection;
    if (to.startsWith("/#")) {
      const id = to.slice(2);
      return location.pathname === "/" && activeSection === id;
    }
    return location.pathname === to;
  };

  return (
    <nav className={`${styles.nav} ${scrolled ? styles.scrolled : ""}`} aria-label="Primary">
      <div className={styles.bar}>
        <Link className={styles.monogram} to="/" aria-label="Emmanuel K. Davidson — Home">
          EKD
        </Link>
        <div
          id="nav-links"
          className={`${styles.inner} ${open ? styles.open : ""}`}
        >
          {navLinks.map((link) => (
            <Link
              key={link.to}
              className={`${styles.link} ${isActive(link.to) ? styles.active : ""}`}
              to={link.to}
              aria-current={isActive(link.to) ? "page" : undefined}
              onClick={() => setOpen(false)}
            >
              {link.label}
            </Link>
          ))}
        </div>
        <div className={styles.rightControls}>
          <button
            type="button"
            className={styles.themeToggle}
            onClick={toggleTheme}
            aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
          >
            {isDark ? <SunIcon size={18} /> : <MoonIcon size={18} />}
          </button>
          <button
            type="button"
            className={styles.toggle}
            aria-expanded={open}
            aria-controls="nav-links"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((prev) => !prev)}
          >
            {open ? <CloseIcon size={22} /> : <MenuIcon size={22} />}
          </button>
        </div>
      </div>
    </nav>
  );
}
