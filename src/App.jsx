import { useMemo, useState } from 'react';
import { PETS, PRODUCTS, SERVICES } from './data/petShopData';
import { PetIllustration, ProductIllustration } from './components/PetIllustration';
import { Navbar } from './components/Navbar';
import { CartDrawer } from './components/CartDrawer';
import { InquiryModal } from './components/InquiryModal';

const SPECIES_FILTERS = ['All', 'Dog', 'Cat', 'Bird', 'Rabbit', 'Fish'];
const PRODUCT_FILTERS = ['All', 'Food', 'Toys', 'Beds', 'Accessories'];

export default function App() {
  const [speciesFilter, setSpeciesFilter] = useState('All');
  const [petSearch, setPetSearch] = useState('');
  const [productFilter, setProductFilter] = useState('All');
  const [cart, setCart] = useState([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [modalTarget, setModalTarget] = useState(null);
  const [toast, setToast] = useState('');

  const showToast = (message) => {
    setToast(message);
    window.clearTimeout(window.__pawhavenToast);
    window.__pawhavenToast = window.setTimeout(() => setToast(''), 2600);
  };

  const filteredPets = useMemo(() => {
    const query = petSearch.trim().toLowerCase();
    return PETS.filter((pet) => {
      const matchesSpecies = speciesFilter === 'All' || pet.species === speciesFilter;
      const matchesQuery =
        !query ||
        pet.name.toLowerCase().includes(query) ||
        pet.breed.toLowerCase().includes(query) ||
        pet.species.toLowerCase().includes(query);
      return matchesSpecies && matchesQuery;
    });
  }, [speciesFilter, petSearch]);

  const filteredProducts = useMemo(() => {
    return PRODUCTS.filter(
      (product) => productFilter === 'All' || product.category === productFilter
    );
  }, [productFilter]);

  const addToCart = (item, subtitle) => {
    setCart((prev) => {
      const existing = prev.find((entry) => entry.id === item.id);
      if (existing) {
        return prev.map((entry) =>
          entry.id === item.id ? { ...entry, quantity: entry.quantity + 1 } : entry
        );
      }
      return [...prev, { id: item.id, name: item.name, price: item.price, subtitle, quantity: 1 }];
    });
    showToast(`Added ${item.name} to basket`);
  };

  const updateCartQty = (id, nextQty) => {
    if (nextQty <= 0) {
      setCart((prev) => prev.filter((item) => item.id !== id));
      return;
    }
    setCart((prev) =>
      prev.map((item) => (item.id === id ? { ...item, quantity: nextQty } : item))
    );
  };

  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <div id="top">
      <Navbar cartCount={cartCount} onOpenCart={() => setIsCartOpen(true)} />

      <main>
        {/* Hero */}
        <section className="hero">
          <div className="container">
            <div className="hero-card">
              <div>
                <span className="eyebrow">Trusted Local Pet Shop &amp; Care</span>
                <h1>Healthy companions, wholesome supplies, happy tails.</h1>
                <p>
                  Meet vet-checked puppies, kittens, birds, and small pets, stock up on
                  everyday nutrition and toys, or book a gentle spa grooming session.
                </p>
                <div className="hero-actions">
                  <a href="#pets" className="btn btn-primary">
                    Browse Pets
                  </a>
                  <a href="#shop" className="btn btn-secondary">
                    Shop Supplies
                  </a>
                </div>
                <div className="hero-stats">
                  <div className="stat">
                    <strong>100%</strong>
                    <span>Health-checked pets</span>
                  </div>
                  <div className="stat">
                    <strong>4.9 / 5</strong>
                    <span>Pet parent rating</span>
                  </div>
                  <div className="stat">
                    <strong>7 Days</strong>
                    <span>In-store care support</span>
                  </div>
                </div>
              </div>

              <div className="hero-visual" aria-hidden="true">
                <div className="hero-tile" style={{ background: '#FFFBEB' }}>
                  <PetIllustration species="Dog" accent="#D97706" />
                  <span>Dogs</span>
                </div>
                <div className="hero-tile" style={{ background: '#EEF2FF' }}>
                  <PetIllustration species="Cat" accent="#4F46E5" />
                  <span>Cats</span>
                </div>
                <div className="hero-tile" style={{ background: '#ECFDF5' }}>
                  <PetIllustration species="Bird" accent="#15803D" />
                  <span>Birds</span>
                </div>
                <div className="hero-tile" style={{ background: '#FFF7ED' }}>
                  <PetIllustration species="Rabbit" accent="#C2410C" />
                  <span>Small Pets</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Pets Section */}
        <section id="pets" className="section">
          <div className="container">
            <div className="section-header">
              <div>
                <h2>Meet Our Companions</h2>
                <p>Filter by species or search by breed to find your newest friend.</p>
              </div>
            </div>

            <div className="toolbar">
              <div className="chips" role="tablist" aria-label="Filter pets by species">
                {SPECIES_FILTERS.map((species) => (
                  <button
                    key={species}
                    type="button"
                    className={`chip ${speciesFilter === species ? 'active' : ''}`}
                    onClick={() => setSpeciesFilter(species)}
                  >
                    {species}
                  </button>
                ))}
              </div>
              <input
                type="search"
                className="search-input"
                placeholder="Search name or breed..."
                value={petSearch}
                onChange={(e) => setPetSearch(e.target.value)}
                aria-label="Search pets"
              />
            </div>

            {filteredPets.length === 0 ? (
              <div className="empty-state">
                No pets match your current filter. Try clearing the search box.
              </div>
            ) : (
              <div className="grid-3">
                {filteredPets.map((pet) => (
                  <article key={pet.id} className="card">
                    <div className="card-media" style={{ backgroundColor: pet.color }}>
                      <span className="badge-pill">{pet.tag}</span>
                      <PetIllustration species={pet.species} accent={pet.accent} />
                    </div>
                    <div className="card-body">
                      <div className="card-top">
                        <h3 className="card-title">{pet.name}</h3>
                        <span className="price">₹{pet.price}</span>
                      </div>
                      <p className="card-meta">
                        {pet.breed} &middot; {pet.age} &middot; {pet.gender}
                      </p>
                      <p className="card-desc">{pet.description}</p>
                      <div className="card-actions">
                        <button
                          type="button"
                          className="btn btn-secondary"
                          onClick={() => setModalTarget({ type: 'pet', item: pet })}
                        >
                          Meet {pet.name}
                        </button>
                        <button
                          type="button"
                          className="btn btn-primary"
                          onClick={() => addToCart(pet, `${pet.breed} reservation`)}
                        >
                          Reserve
                        </button>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            )}
          </div>
        </section>

        {/* Supplies Section */}
        <section id="shop" className="section">
          <div className="container">
            <div className="section-header">
              <div>
                <h2>Pet Essentials &amp; Treats</h2>
                <p>Thoughtfully selected food, cozy beds, and durable toys.</p>
              </div>
            </div>

            <div className="toolbar">
              <div className="chips" role="tablist" aria-label="Filter supplies by category">
                {PRODUCT_FILTERS.map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    className={`chip ${productFilter === cat ? 'active' : ''}`}
                    onClick={() => setProductFilter(cat)}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid-3">
              {filteredProducts.map((product) => (
                <article key={product.id} className="card">
                  <div className="card-media" style={{ backgroundColor: product.color }}>
                    <span className="badge-pill">{product.category}</span>
                    <ProductIllustration category={product.category} accent={product.accent} />
                  </div>
                  <div className="card-body">
                    <div className="card-top">
                      <h3 className="card-title">{product.name}</h3>
                      <span className="price">₹{product.price}</span>
                    </div>
                    <p className="card-meta">
                      For {product.petType} &middot; {product.unit} &middot; &#9733;{' '}
                      {product.rating}
                    </p>
                    <p className="card-desc">{product.description}</p>
                    <div className="card-actions">
                      <button
                        type="button"
                        className="btn btn-primary"
                        onClick={() => addToCart(product, product.unit)}
                      >
                        Add to Basket
                      </button>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Services Section */}
        <section id="services" className="section services-section">
          <div className="container">
            <div className="section-header">
              <div>
                <h2>Care, Grooming &amp; Daycare</h2>
                <p>Gentle, stress-free care led by certified pet stylists and technicians.</p>
              </div>
            </div>

            <div className="grid-3">
              {SERVICES.map((service) => (
                <article key={service.id} className="service-card">
                  <div className="card-top">
                    <h3 className="card-title">{service.title}</h3>
                    <span className="price">₹{service.price}</span>
                  </div>
                  <span style={{ fontSize: '0.85rem', color: 'var(--muted)' }}>
                    Duration: {service.duration}
                  </span>
                  <ul className="service-list">
                    {service.highlights.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                  <button
                    type="button"
                    className="btn btn-teal"
                    onClick={() => setModalTarget({ type: 'service', item: service })}
                  >
                    Book Session
                  </button>
                </article>
              ))}
            </div>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="container footer-inner">
          <span>
            <strong>PawHaven Pet Shop</strong> &middot; 124 Maple Lane &middot; Open Daily 9am – 7pm
          </span>
          <span>Frontend-only React &amp; Vite demo</span>
        </div>
      </footer>

      <CartDrawer
        isOpen={isCartOpen}
        items={cart}
        onClose={() => setIsCartOpen(false)}
        onUpdateQty={updateCartQty}
        onClearCart={() => setCart([])}
      />

      <InquiryModal
        target={modalTarget}
        onClose={() => setModalTarget(null)}
        onConfirm={showToast}
      />

      {toast && (
        <div className="toast" role="status" aria-live="polite">
          {toast}
        </div>
      )}
    </div>
  );
}
