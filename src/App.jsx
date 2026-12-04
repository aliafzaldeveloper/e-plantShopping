import React from "react";
import { Link, NavLink, Route, Routes, useLocation } from "react-router-dom";
import { useSelector } from "react-redux";
import ProductList from "./ProductList";
import CartItem from "./CartItem";
import AboutUs from "./AboutUs";

function Navigation() {
  const cartItems = useSelector((state) => state.cart.items);
  const cartCount = cartItems.reduce((total, item) => total + item.quantity, 0);

  return (
    <header className="navbar">
      <Link to="/" className="brand">
        <span className="brand-icon">✿</span>
        <span>Paradise Nursery</span>
      </Link>
      <nav className="nav-links">
        <NavLink to="/" end>Home</NavLink>
        <NavLink to="/plants">Plants</NavLink>
        <NavLink to="/about">About Us</NavLink>
        <NavLink to="/cart" className="cart-link">
          Cart <span className="cart-count">{cartCount}</span>
        </NavLink>
      </nav>
    </header>
  );
}

function LandingPage() {
  return (
    <main className="landing-page">
      <div className="landing-shade" />
      <section className="landing-content">
        <p className="landing-kicker">Bring nature closer</p>
        <h1>Paradise Nursery</h1>
        <p className="landing-description">
          Make room for a little more green. Find beautiful plants to make
          your home feel fresh, peaceful, and full of life.
        </p>
        <Link to="/plants" className="primary-button">Get Started <span>→</span></Link>
      </section>
      <div className="landing-note">GROW SOMETHING GOOD</div>
    </main>
  );
}

function ScrollToTop() {
  const location = useLocation();
  React.useEffect(() => {
    window.scrollTo(0, 0);
  }, [location.pathname]);
  return null;
}

export default function App() {
  return (
    <>
      <ScrollToTop />
      <Navigation />
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/plants" element={<ProductList />} />
        <Route path="/about" element={<AboutUs />} />
        <Route path="/cart" element={<CartItem />} />
        <Route path="*" element={<LandingPage />} />
      </Routes>
      <footer className="site-footer">
        <p>© {new Date().getFullYear()} Paradise Nursery</p>
        <p>Grow your own little paradise.</p>
      </footer>
    </>
  );
}
