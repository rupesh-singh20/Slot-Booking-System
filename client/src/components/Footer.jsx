import { Link } from "react-router-dom";

const Footer = () => {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          {/* Brand */}
          <div>
            <h4>🌿 KineticAge</h4>
            <p>
              Senior wellness and mobility services designed to help you stay
              active, balanced, and healthy at every age. Book a session today.
            </p>
          </div>

          {/* Quick links */}
          <div>
            <h4>Quick Links</h4>
            <ul>
              <li><Link to="/">Home</Link></li>
              <li><Link to="/services">Services</Link></li>
              <li><Link to="/login">Login</Link></li>
              <li><Link to="/register">Register</Link></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4>Contact</h4>
            <ul>
              <li>📍 Bengaluru, India</li>
              <li>📞 +91 98765 43210</li>
              <li>✉️ hello@kineticage.in</li>
              <li>🕘 Mon–Sat, 9AM–6PM</li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <p>&copy; {new Date().getFullYear()} KineticAge. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
