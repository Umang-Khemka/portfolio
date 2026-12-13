import Link from "next/link";
import GitHubIcon from "./GitHubIcon";

export default function Footer() {
  return (
    <footer className="footer">
      <Link className="footer-mark" href="/">
        UK
      </Link>

      <div className="footer-right">
        <div className="footer-socials">
          <a href="https://www.linkedin.com/in/umang-khemka-9ab713295/" aria-label="LinkedIn" title="LinkedIn">
            <svg viewBox="0 0 24 24" width="19" height="19" fill="currentColor">
              <path d="M4.98 3.5a2.5 2.5 0 1 1 0 5.001 2.5 2.5 0 0 1 0-5.001zM3 9h4v12H3zM9 9h3.6v1.71h.05c.5-.95 1.73-1.95 3.56-1.95C20.1 8.76 21 11.13 21 14.28V21h-4v-5.95c0-1.42-.03-3.25-1.98-3.25-1.98 0-2.29 1.55-2.29 3.15V21H9z" />
            </svg>
          </a>
          <a href="https://github.com/Umang-Khemka" aria-label="GitHub" title="GitHub">
            <GitHubIcon size={19} />
          </a>
          <a href="https://leetcode.com/u/Khemka2005/" aria-label="LeetCode" title="LeetCode">
            <svg viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" strokeWidth="1.6">
              <path d="M8 8l-4 4 4 4M16 8l4 4-4 4M13 5l-3 14" />
            </svg>
          </a>
          <a href="https://x.com/UmangKhemka2005" aria-label="X" title="X">
            <svg viewBox="0 0 24 24" width="17" height="17" fill="currentColor">
              <path d="M18.146 2H21l-7.19 8.22L22 22h-6.844l-5.36-7.02L3.6 22H.744l7.73-8.84L2 2h6.99l4.84 6.42L18.146 2Zm-1.2 18h1.9L7.13 4H5.1l11.846 16Z" />
            </svg>
          </a>
        </div>
        <p className="footer-copy">© 2026 UMANG KHEMKA</p>
      </div>
    </footer>
  );
}
