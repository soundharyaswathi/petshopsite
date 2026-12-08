export function Navbar({ cartCount, onOpenCart }) {
  return (
    <header className="navbar">
      <div className="container navbar-inner">
        <a href="#top" className="brand">
          <span className="brand-mark" aria-hidden="true">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor">
              <circle cx="7" cy="8" r="2.2" />
              <circle cx="12" cy="6" r="2.2" />
              <circle cx="17" cy="8" r="2.2" />
              <circle cx="19" cy="13" r="2" />
              <path d="M12 10.5c-3.2 0-5.8 2.4-5.8 5.2 0 1.8 1.4 3.3 3.2 3.3 1.1 0 1.7-.4 2.6-.4s1.5.4 2.6.4c1.8 0 3.2-1.5 3.2-3.3 0-2.8-2.6-5.2-5.8-5.2z" />
            </svg>
          </span>
          <span>PawHaven</span>
        </a>

        <nav className="nav-links" aria-label="Primary">
          <a href="#pets">Adopt &amp; Pets</a>
          <a href="#shop">Supplies</a>
          <a href="#services">Care &amp; Grooming</a>
        </nav>

        <button type="button" className="cart-btn" onClick={onOpenCart}>
          <span>Cart</span>
          <span className="cart-badge">{cartCount}</span>
        </button>
      </div>
    </header>
  );
}
