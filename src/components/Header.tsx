import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { DISEF_LOGO_SRC } from "@/data/site";

const nav = [  { to: "/", label: "Home", end: true },
  { to: "/about", label: "About" },
  { to: "/our-work", label: "Our work" },
  { to: "/stories", label: "Stories & media" },
  { to: "/get-involved", label: "Get involved" },
  { to: "/contact", label: "Contact" },
];

export function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="site-header">
      <div className="container header-inner">
        <Link to="/" className="brand" onClick={() => setOpen(false)}>
          <img
            className="brand-logo"
            src={DISEF_LOGO_SRC}
            alt=""
            width={48}
            height={48}
            decoding="async"
          />
          <span className="brand-text">            <span className="brand-name">Dr. Isa El-buba Foundation</span>
            <span className="brand-tagline">Hope · Justice · Communities</span>
          </span>
        </Link>
        <button
          type="button"
          className="nav-toggle"
          aria-expanded={open}
          aria-controls="primary-nav"
          onClick={() => setOpen((v) => !v)}
        >
          <span className="sr-only">Menu</span>
          <span className={`nav-toggle-bars ${open ? "open" : ""}`} aria-hidden />
        </button>
        <nav id="primary-nav" className={`main-nav ${open ? "open" : ""}`} aria-label="Primary">
          <ul>
            {nav.map((item) => (
              <li key={item.to}>
                <NavLink
                  to={item.to}
                  end={item.end}
                  className={({ isActive }) => (isActive ? "active" : undefined)}
                  onClick={() => setOpen(false)}
                >
                  {item.label}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
}
