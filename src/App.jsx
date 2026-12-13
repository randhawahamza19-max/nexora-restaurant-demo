import { useState } from "react";
import {
  ArrowUpRight, Menu, X, Clock, MapPin, Phone, Star
} from "lucide-react";
import "./App.css";

const dishes = [
  {
    name: "Truffle Mushroom Pasta",
    category: "SIGNATURE",
    price: "$18",
    description: "Fresh handmade pasta, wild mushrooms and parmesan.",
    image: "https://images.unsplash.com/photo-1473093295043-cdd812d0e601?w=900"
  },
  {
    name: "Grilled Ribeye Steak",
    category: "CHEF'S SPECIAL",
    price: "$28",
    description: "Premium grilled steak with herbs and roasted vegetables.",
    image: "https://images.unsplash.com/photo-1600891964092-4316c288032e?w=900"
  },
  {
    name: "Burrata Garden Salad",
    category: "FRESH & LIGHT",
    price: "$14",
    description: "Creamy burrata, tomatoes, basil and olive oil.",
    image: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=900"
  }
];

function App() {
  const [menuOpen, setMenuOpen] = useState(false);

  const reservationLink =
    "https://wa.me/923088310371?text=Hello%2C%20I%20would%20like%20to%20make%20a%20restaurant%20reservation.";

  return (
    <main>
      <nav className="navbar">
        <a className="brand" href="#home">
          EMBER <span>& OLIVE</span>
          <small>RESTAURANT CONCEPT</small>
        </a>

        <button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)}>
          {menuOpen ? <X /> : <Menu />}
        </button>

        <div className={`nav-links ${menuOpen ? "show" : ""}`}>
          {["Home", "Menu", "Story", "Contact"].map(item => (
            <a key={item} href={`#${item.toLowerCase()}`}
              onClick={() => setMenuOpen(false)}>
              {item}
            </a>
          ))}
          <a className="nav-reserve" href={reservationLink}
            target="_blank" rel="noreferrer">
            Reserve a Table <ArrowUpRight size={16}/>
          </a>
        </div>
      </nav>

      <section className="hero" id="home">
        <div className="hero-content">
          <span className="eyebrow">A TASTE OF SOMETHING SPECIAL</span>
          <h1>Good food.<br/><i>Beautiful</i> moments.</h1>
          <p>
            Thoughtfully prepared dishes, fresh ingredients and
            unforgettable moments around the table.
          </p>
          <div className="hero-actions">
            <a className="primary-btn" href="#menu">
              Explore Our Menu <ArrowUpRight size={18}/>
            </a>
            <a className="outline-btn" href={reservationLink}
              target="_blank" rel="noreferrer">
              Book a Table
            </a>
          </div>
          <div className="hero-note">
            <Star size={15}/> CRAFTED WITH PASSION · SERVED WITH LOVE
          </div>
        </div>
        <div className="hero-image">
          <img
            src="https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=1400"
            alt="Elegant restaurant dining experience"
          />
          <div className="image-label">
            <span>01 / 03</span>
            <strong>THE ART OF DINING</strong>
          </div>
        </div>
      </section>

      <section className="intro">
        <span className="eyebrow">MORE THAN JUST A MEAL</span>
        <h2>Where every detail<br/>creates a <i>memory.</i></h2>
        <p>
          From carefully selected ingredients to the warmth of
          our dining space, we believe every meal deserves to be special.
        </p>
      </section>

      <section className="menu-section section" id="menu">
        <div className="section-heading">
          <div>
            <span className="eyebrow">MADE FRESH, SERVED WITH LOVE</span>
            <h2>Our <i>favorites.</i></h2>
          </div>
          <span className="menu-count">A SELECTION OF SIGNATURE DISHES</span>
        </div>

        <div className="dish-grid">
          {dishes.map(dish => (
            <article className="dish-card" key={dish.name}>
              <div className="dish-image">
                <img src={dish.image} alt={dish.name}/>
                <span>{dish.category}</span>
              </div>
              <div className="dish-info">
                <div>
                  <h3>{dish.name}</h3>
                  <p>{dish.description}</p>
                </div>
                <strong>{dish.price}</strong>
              </div>
            </article>
          ))}
        </div>
        <p className="demo-note">
          * Sample menu and prices for this portfolio demonstration.
        </p>
      </section>

      <section className="story section" id="story">
        <div className="story-image">
          <img
            src="https://images.unsplash.com/photo-1559339352-11d035aa65de?w=1200"
            alt="Warm restaurant interior"
          />
        </div>
        <div className="story-content">
          <span className="eyebrow">OUR PHILOSOPHY</span>
          <h2>Simple ingredients.<br/><i>Extraordinary</i> experiences.</h2>
          <p>
            Great dining is about more than what's on the plate.
            It's the atmosphere, the company, the aromas and the
            little moments that stay with you.
          </p>
          <a href="#contact" className="text-link">
            Discover our story <ArrowUpRight size={17}/>
          </a>
        </div>
      </section>

      <section className="reservation section">
        <span className="eyebrow">YOUR TABLE IS WAITING</span>
        <h2>Make tonight<br/><i>special.</i></h2>
        <p>Good food tastes even better when shared.</p>
        <a className="primary-btn" href={reservationLink}
          target="_blank" rel="noreferrer">
          Reserve Your Table <ArrowUpRight size={18}/>
        </a>
      </section>

      <footer id="contact">
        <div className="footer-brand">
          <a className="brand" href="#home">
            EMBER <span>& OLIVE</span>
            <small>RESTAURANT CONCEPT</small>
          </a>
          <p>A little more flavor. A lot more feeling.</p>
        </div>

        <div className="footer-details">
          <div><MapPin/><span>Location: Demo restaurant<br/>Address not applicable</span></div>
          <div><Clock/><span>Sample hours: 12 PM – 11 PM</span></div>
          <div><Phone/><span>Demo reservation contact</span></div>
        </div>

        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} EMBER & OLIVE. DEMO CONCEPT.</span>
          <span>DESIGNED BY NEXORA STUDIOS</span>
          <a href="https://instagram.com" aria-label="Instagram">
            Instagram
          </a>
        </div>
      </footer>
    </main>
  );
}

export default App;
