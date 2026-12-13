"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import GitHubIcon from "./GitHubIcon";

const navItems = [
  { label: "Home",       href: "/" },
  { label: "Projects",   href: "/projects" },
  { label: "About",      href: "/about" },
  { label: "Experience", href: "/experience" },
  { label: "Education",  href: "/education" },
  { label: "Contact",    href: "/contact" },
];

// Shared by the desktop bar and the mobile drawer
const socialLinks = (
  <>
    <a href="https://www.linkedin.com/in/umang-khemka-9ab713295/" aria-label="LinkedIn" title="LinkedIn">in</a>
    <a href="https://github.com/Umang-Khemka" aria-label="GitHub" title="GitHub">
      <GitHubIcon size={18} />
    </a>
    <a href="https://mail.google.com/mail/?view=cm&fs=1&to=umangk200511@gmail.com" target="_blank" rel="noopener noreferrer" aria-label="Email" title="Email">
      <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.6">
        <rect x="2.5" y="4.5" width="19" height="15" rx="2" />
        <path d="M3 6l9 7 9-7" />
      </svg>
    </a>
    <a href="/resume.pdf" aria-label="Resume" title="Resume">
      <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.6">
        <path d="M6 2.5h8l4 4V21a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1V3.5a1 1 0 0 1 1-1Z" />
        <path d="M14 2.5V7h4M8 12h8M8 15.5h8M8 9h3" />
      </svg>
    </a>
  </>
);

const HERO_PAGES = new Set(["/", "/projects", "/contact"]);

export default function Navbar() {
  const pathname = usePathname();
  const hasHero = HERO_PAGES.has(pathname);
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    if (!hasHero) return;
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, [hasHero]);

  // Close menu on route change
  const [menuPath, setMenuPath] = useState(pathname);
  if (menuPath !== pathname) {
    setMenuPath(pathname);
    setMenuOpen(false);
  }

  // Lock body scroll when menu is open
  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [menuOpen]);

  const navClass = [
    "nav",
    !hasHero ? "solid" : scrolled ? "scrolled" : "",
    menuOpen ? "menu-open" : "",
  ].filter(Boolean).join(" ");

  return (
    <>
      <nav className={navClass}>
        <Link className="nav-mark" href="/">UK</Link>

        {/* Desktop links */}
        <ul className="nav-links">
          {navItems.map(({ label, href }) => (
            <li key={href}>
              <Link href={href} className={pathname === href ? "active" : ""}>
                {label}
              </Link>
            </li>
          ))}
        </ul>

        <div className="nav-right">
          {/* Desktop socials */}
          <div className="nav-socials">
            {socialLinks}
          </div>

          {/* Hamburger — mobile only */}
          <button
            className="nav-hamburger"
            onClick={() => setMenuOpen((o) => !o)}
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
          >
            <span />
            <span />
            <span />
          </button>
        </div>
      </nav>

      {/* Mobile drawer */}
      {menuOpen && (
        <div className="nav-drawer" onClick={() => setMenuOpen(false)}>
          <div className="nav-drawer-inner" onClick={(e) => e.stopPropagation()}>
            <ul>
              {navItems.map(({ label, href }) => (
                <li key={href}>
                  <Link
                    href={href}
                    className={pathname === href ? "active" : ""}
                    onClick={() => setMenuOpen(false)}
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
            <div className="nav-drawer-socials">
              {socialLinks}
            </div>
          </div>
        </div>
      )}
    </>
  );
}