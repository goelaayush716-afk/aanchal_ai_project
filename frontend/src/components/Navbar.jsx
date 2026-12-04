import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  const { cart, openCart } = useCart();

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 60);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
  }, [location.pathname, location.hash]);

  const handleHashNav = (e, sectionId) => {
    e.preventDefault();
    setMenuOpen(false);

    if (location.pathname === '/') {
      const target = document.getElementById(sectionId);
      if (target) {
        target.scrollIntoView({ behavior: 'smooth' });
      }
    } else {
      navigate(`/#${sectionId}`);
    }
  };

  return (
    <nav className={`navbar${scrolled ? ' scrolled' : ''}`} id="navbar">
      <div className="container">
        <Link to="/" className="nav-logo">
          LU<span>VIA</span>
        </Link>
        <ul className={`nav-links${menuOpen ? ' open' : ''}`} id="navLinks">
          <li>
            <NavLink to="/" end>
              Home
            </NavLink>
          </li>
          <li>
            <a href="/#collection" onClick={(e) => handleHashNav(e, 'collection')}>
              Collection
            </a>
          </li>
          <li>
            <NavLink to="/product">Shop</NavLink>
          </li>
          <li>
            <NavLink to="/about">About</NavLink>
          </li>
          <li>
            <a href="/#vip-club" onClick={(e) => handleHashNav(e, 'vip-club')}>
              VIP Club
            </a>
          </li>
          <li>
            <button
              type="button"
              className="nav-cart-btn"
              onClick={() => {
                setMenuOpen(false);
                openCart();
              }}
              aria-label="Open shopping bag"
            >
              Bag ({cart.totalCount})
            </button>
          </li>
        </ul>
        <div
          className={`hamburger${menuOpen ? ' open' : ''}`}
          id="hamburger"
          onClick={() => setMenuOpen((prev) => !prev)}
          role="button"
          tabIndex={0}
          aria-label="Toggle navigation menu"
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              setMenuOpen((prev) => !prev);
            }
          }}
        >
          <span />
          <span />
          <span />
        </div>
      </div>
    </nav>
  );
}
