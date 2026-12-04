import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-brand">
            <Link to="/" className="nav-logo">
              LU<span>VIA</span>
            </Link>
            <p>
              Timeless luxury crafted for modern elegance. Every bag is a promise
              of excellence.
            </p>
            <p className="footer-tagline">"Carry Confidence."</p>
          </div>
          <div className="footer-col">
            <h4>Collections</h4>
            <Link to="/product?item=handbag">Designer Handbags</Link>
            <Link to="/product?item=clutch">Evening Clutches</Link>
            <Link to="/product?item=tote">Luxury Tote Bags</Link>
            <Link to="/product?item=limited">Limited Edition</Link>
          </div>
          <div className="footer-col">
            <h4>Company</h4>
            <Link to="/about">About Us</Link>
            <Link to="/#craftsmanship">Craftsmanship</Link>
            <Link to="/about">Sustainability</Link>
            <Link to="/about">Careers</Link>
          </div>
          <div className="footer-col">
            <h4>Support</h4>
            <Link to="/#vip-club">Contact Us</Link>
            <Link to="/product">Shipping &amp; Returns</Link>
            <Link to="/product">Care Guide</Link>
            <Link to="/product">EMI Options</Link>
          </div>
        </div>
        <div className="footer-bottom">
          <p>&copy; 2026 Luvia. All rights reserved. Luxury Redefined.</p>
          <div className="footer-social">
            <a href="#instagram" aria-label="Instagram" onClick={(e) => e.preventDefault()}>
              IG
            </a>
            <a href="#twitter" aria-label="Twitter" onClick={(e) => e.preventDefault()}>
              TW
            </a>
            <a href="#facebook" aria-label="Facebook" onClick={(e) => e.preventDefault()}>
              FB
            </a>
            <a href="#pinterest" aria-label="Pinterest" onClick={(e) => e.preventDefault()}>
              PN
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
