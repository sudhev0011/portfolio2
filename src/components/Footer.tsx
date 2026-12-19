import { Link } from "react-router-dom";
import { profile } from "../data/portfolio";
import { Button } from "./Button";

export function Footer() {
  return (
    <footer className="footer-cta">
      <div className="footer-cta__gradient" aria-hidden="true">
        <div className="footer-cta__side-tint" />
      </div>

      <div className="footer-cta__top">
        <h2 className="t-h1 footer-cta__title">Looking for a MERN developer? Let’s talk</h2>
        <Button label="Get in touch" to="/contact" variant="secondary" size="lg" />
      </div>

      <div className="footer-cta__bottom-wrap">
        <div className="footer-bottom">
          <div className="footer-bottom__intro">
            <div className="t-h1">{profile.shortName}</div>
            <p className="footer-bottom__desc">{profile.footerDescription}</p>
          </div>

          <div className="footer-bottom__cols">
            <div className="footer-col">
              <span className="footer-col__heading">Pages</span>
              <Link to="/work" className="footer-col__link">
                Work
              </Link>
              <Link to="/#services" className="footer-col__link">
                Skills
              </Link>
              <Link to="/about" className="footer-col__link">
                About
              </Link>
              <Link to="/resume" className="footer-col__link">
                Resume
              </Link>
              <Link to="/contact" className="footer-col__link">
                Contact
              </Link>
            </div>

            <div className="footer-col">
              <span className="footer-col__heading">Legal</span>
              <Link to="/legal/privacy-policy" className="footer-col__link">
                Privacy Policy
              </Link>
              <Link to="/legal/terms-of-service" className="footer-col__link">
                Terms of Service
              </Link>
            </div>

            <div className="footer-col">
              <span className="footer-col__heading">Contact</span>
              <a href={`mailto:${profile.email}`} className="footer-col__link">
                {profile.email}
              </a>
              <a href={profile.github} target="_blank" rel="noreferrer" className="footer-col__link">
                GitHub
              </a>
              <a href={profile.linkedin} target="_blank" rel="noreferrer" className="footer-col__link">
                LinkedIn
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
