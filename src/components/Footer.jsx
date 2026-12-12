import { Link } from "react-router-dom";
import Icon from "./Icon.jsx";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="cta">
          <div>
            <h2>Home feeling a little unfinished?</h2>
            <p>Let’s take something off your list.</p>
          </div>
          <Link to="/services" className="btn btn--lime btn--md">
            Find a Technician <Icon id="i-arrow" />
          </Link>
        </div>

        <div className="footer__grid">
          <div className="footer__brand">
            <a href="#top" className="logo logo--light">WeFixIt</a>
            <p className="footer__tag">Good people. Great fixes.</p>
            <p className="footer__small">Kathmandu, Nepal<br />Everyday help, right around the corner.</p>
          </div>
          <div>
            <h4>Explore</h4>
            <a href="#services">Services</a>
            <a href="#how">How it works</a>
            <a href="#about">About WeFixIt</a>
          </div>
          <div>
            <h4>For professionals</h4>
            <Link to="/technician">Become a technician</Link>
            <Link to="/safety">Trust &amp; safety</Link>
            <Link to="/help">Help centre</Link>
          </div>
          <div>
            <h4>Get in touch</h4>
            <a href="mailto:support@wefixit.com">support@wefixit.com</a>
            <a href="tel:+97715970480">+977 1 597 0480</a>
            <span>Daily, 7am–9pm</span>
          </div>
        </div>

        <div className="footer__bottom">
          <span>© 2026 WeFixIt. All rights reserved.</span>
          <span className="footer__legal">
            <Link to="/privacy">Privacy policy</Link>
            <Link to="/terms">Terms of service</Link>
            <span>Nepal · NPR</span>
          </span>
        </div>
      </div>
    </footer>
  );
}