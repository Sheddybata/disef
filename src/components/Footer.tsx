import { Link } from "react-router-dom";
import { CONTACT, DISEF_LOGO_SRC } from "@/data/site";
import { SocialFooterIcon } from "@/components/SocialFooterIcons";

export function Footer() {  return (
    <footer className="site-footer">
      <div className="container footer-grid">
        <div className="footer-brand-col">
          <img
            className="footer-logo"
            src={DISEF_LOGO_SRC}
            alt=""
            width={160}
            height={80}
            decoding="async"
          />
          <p className="footer-brand">Dr. Isa El-buba Foundation</p>
          <p className="footer-mission">
            Creating lasting social change through peace, justice, and sustainable development across Nigeria.
          </p>
        </div>
        <div>
          <p className="footer-heading">Explore</p>
          <ul className="footer-links">
            <li>
              <Link to="/our-work">Our work</Link>
            </li>
            <li>
              <Link to="/stories">Stories & media</Link>
            </li>
            <li>
              <Link to="/get-involved">Get involved</Link>
            </li>
          </ul>
        </div>
        <div>
          <p className="footer-heading">Contact</p>
          <p className="footer-contact">
            <a href={`tel:${CONTACT.phoneTel}`}>{CONTACT.phoneDisplay}</a>
            <br />
            <a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a>
            <br />
            {CONTACT.addressLines.map((line) => (
              <span key={line}>
                {line}
                <br />
              </span>
            ))}
          </p>
        </div>
      </div>
      <div className="footer-bar">
        <div className="container footer-bar-inner">
          <p>© {new Date().getFullYear()} Dr. Isa El-buba Foundation. All rights reserved.</p>
          <div className="social">
            {CONTACT.social.map((s) => (
              <a
                key={s.label}
                className="social-link"
                href={s.href}
                target="_blank"
                rel="noreferrer"
              >
                <span className="social-link-icon">
                  <SocialFooterIcon label={s.label} />
                </span>
                <span className="social-link-label">{s.label}</span>
              </a>
            ))}
          </div>        </div>
      </div>
    </footer>
  );
}
