import { useEffect, useState } from "react";
import "./App.css";

/* =========================================================
   HERO SLIDES
========================================================= */

const heroSlides = [
  {
    image:
      "https://images.unsplash.com/photo-1601050690597-df0568f70950?auto=format&fit=crop&w=1600&q=85",
    title1: "अस्सल चव,",
    title2: "आपल्या खानावळीची!",
    subtitle:
      "घरील्यासारखा चवीचे जेवण, आता तुमच्या शहरात — कृष्णकला खानावळ.",
  },
  {
    image:
      "https://images.unsplash.com/photo-1601050690117-94f5f6fa8bd7?auto=format&fit=crop&w=1600&q=85",
    title1: "घरची चव,",
    title2: "मनापासून!",
    subtitle:
      "ताजे मसाले, पारंपरिक पाककृती आणि प्रेमाने बनवलेले महाराष्ट्रीय जेवण.",
  },
  {
    image:
      "https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=1600&q=85",
    title1: "चव अशी,",
    title2: "पुन्हा पुन्हा याल!",
    subtitle:
      "Authentic Maharashtrian home-style meals, made fresh every day.",
  },
];

/* =========================================================
   MENU ITEMS
========================================================= */

const menuItems = [
  {
    name: "कोल्हापुरी मिसळ",
    english: "KOLHAPURI MISAL",
    price: 160,
    description:
      "Sprouted lentils, crunchy farsan and our fiery house rassa.",
    image:
      "https://images.unsplash.com/photo-1601050690597-df0568f70950?auto=format&fit=crop&w=700&q=85",
    tag: "Bestseller",
  },
  {
    name: "पिठलं भाकरी",
    english: "PITHLA BHAKRI",
    price: 220,
    description:
      "Silky gram-flour curry with warm, hand-patted jowar bhakri.",
    image:
      "https://images.unsplash.com/photo-1626132647523-66f5bf380027?auto=format&fit=crop&w=700&q=85",
    tag: "Maharashtrian Classic",
  },
  {
    name: "भरली वांगी",
    english: "BHARLI VANGI",
    price: 190,
    description:
      "Baby eggplants filled with a fragrant peanut and coconut masala.",
    image:
      "https://images.unsplash.com/photo-1601050690597-df0568f70950?auto=format&fit=crop&w=700&q=85",
    tag: "Bestseller",
  },
  {
    name: "मसाला भाजी",
    english: "MASALA BHAJI",
    price: 180,
    description:
      "Fresh vegetables cooked with traditional Maharashtrian spices.",
    image:
      "https://images.unsplash.com/photo-1601050690117-94f5f6fa8bd7?auto=format&fit=crop&w=700&q=85",
    tag: "House Speciality",
  },
  {
    name: "तांबडा रस्सा",
    english: "TAMBDA RASSA",
    price: 240,
    description:
      "A bold Kolhapuri curry simmered slowly with toasted spices.",
    image:
      "https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?auto=format&fit=crop&w=700&q=85",
    tag: "From The Kitchen",
  },
  {
    name: "भाजी पोळी",
    english: "BHAJI POLI",
    price: 150,
    description:
      "Homestyle seasonal vegetables served with soft fresh poli.",
    image:
      "https://images.unsplash.com/photo-1626132647523-66f5bf380027?auto=format&fit=crop&w=700&q=85",
    tag: "Homestyle",
  },
];

/* =========================================================
   THALIS
========================================================= */

const thalis = [
  {
    name: "Special Maswadi Thali",
    price: 270,
    type: "VEG",
    image:
      "https://images.unsplash.com/photo-1546833999-b9f581a1996d?auto=format&fit=crop&w=700&q=85",
    description: "Maswadi, Rassa, Bhakri, Kharda, Rice & Salad",
    best: true,
  },
  {
    name: "Veg Thali",
    price: 120,
    type: "VEG",
    image:
      "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=700&q=85",
    description: "3 Sabji, Dal, Rice, Bhakri, Papad, Salad",
  },
  {
    name: "Paneer Thali",
    price: 210,
    type: "VEG",
    image:
      "https://images.unsplash.com/photo-1631452180519-c014fe946bc7?auto=format&fit=crop&w=700&q=85",
    description: "Paneer Bhaji, Dal, Rice, Bhakri & Salad",
  },
  {
    name: "Maharashtrian Thali",
    price: 190,
    type: "VEG",
    image:
      "https://images.unsplash.com/photo-1596797038530-2c107229654b?auto=format&fit=crop&w=700&q=85",
    description:
      "Traditional Maharashtrian dishes with rice and bhakri",
  },
];

/* =========================================================
   REVIEWS
========================================================= */

const reviews = [
  {
    name: "Vikram P.",
    source: "Swiggy Review",
    text:
      "Warm service, generous portions, and that real Maharashtrian kick. Our family's weekend favourite.",
  },
  {
    name: "Rohit K.",
    source: "Zomato Review",
    text:
      "Authentic Maharashtrian taste. Their rassa is just amazing — reminds me of my hometown.",
  },
  {
    name: "Anjali D.",
    source: "Google Review",
    text:
      "The Maswadi Thali has the perfect balance of spice and flavour. Everything was fresh and tasty.",
  },
  {
    name: "Sneha M.",
    source: "Google Review",
    text:
      "Great food, friendly service and generous portions. Highly recommended for Maharashtrian food lovers.",
  },
];

/* =========================================================
   GALLERY
========================================================= */

const galleryImages = [
  {
    image:
      "https://images.unsplash.com/photo-1601050690117-94f5f6fa8bd7?auto=format&fit=crop&w=900&q=85",
    title: "Traditional Maharashtrian Cooking",
  },
  {
    image:
      "https://images.unsplash.com/photo-1626132647523-66f5bf380027?auto=format&fit=crop&w=900&q=85",
    title: "Freshly Prepared Bhakri",
  },
  {
    image:
      "https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?auto=format&fit=crop&w=900&q=85",
    title: "Special Maharashtrian Curry",
  },
  {
    image:
      "https://images.unsplash.com/photo-1596797038530-2c107229654b?auto=format&fit=crop&w=900&q=85",
    title: "Fresh Spices",
  },
  {
    image:
      "https://images.unsplash.com/photo-1617692855027-33b14f061079?auto=format&fit=crop&w=900&q=85",
    title: "Freshly Made Food",
  },
  {
    image:
      "https://images.unsplash.com/photo-1585937421612-70a008356fbe?auto=format&fit=crop&w=900&q=85",
    title: "Authentic Indian Flavours",
  },
];

/* =========================================================
   APP
========================================================= */

function App() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [currentReview, setCurrentReview] = useState(0);
  const [cart, setCart] = useState([]);
  const [showCart, setShowCart] = useState(false);

  /* Hero slider */
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % heroSlides.length);
    }, 5000);

    return () => clearInterval(timer);
  }, []);

  /* Review slider */
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentReview((prev) => (prev + 1) % reviews.length);
    }, 5000);

    return () => clearInterval(timer);
  }, []);

  /* Add item */
  const addToOrder = (item) => {
    setCart((prev) => [...prev, item]);
    setShowCart(true);
  };

  /* Remove item */
  const removeFromOrder = (index) => {
    setCart((prev) => prev.filter((_, i) => i !== index));
  };

  /* Review controls */
  const nextReview = () => {
    setCurrentReview((prev) => (prev + 1) % reviews.length);
  };

  const previousReview = () => {
    setCurrentReview(
      (prev) => (prev - 1 + reviews.length) % reviews.length
    );
  };

  /* Cart total */
  const total = cart.reduce((sum, item) => sum + item.price, 0);

  const slide = heroSlides[currentSlide];
  const review = reviews[currentReview];

  return (
    <div className="app">

      {/* =====================================================
          NAVBAR
      ===================================================== */}

      <header className="navbar">
        <div className="nav-container">

          <a href="#home" className="logo">
            <div className="logo-circle">कु</div>

            <div className="logo-text">
              <strong>कृष्णकला</strong>
              <span>खानावळ</span>
            </div>
          </a>

          <nav className="nav-links">
            <a href="#home">⌂ Home</a>
            <a href="#menu">🍴 Menu</a>
            <a href="#about">ⓘ About Us</a>
            <a href="#reviews">♡ Wall of Love</a>
            <a href="#gallery">▧ Gallery</a>
            <a href="#contact">✉ Contact Us</a>
          </nav>

          <div className="nav-right">

            <a
              href="https://instagram.com"
              target="_blank"
              rel="noreferrer"
              className="social"
              aria-label="Instagram"
            >
              ◎
            </a>

            <a
              href="https://facebook.com"
              target="_blank"
              rel="noreferrer"
              className="social"
              aria-label="Facebook"
            >
              f
            </a>

            <a
              href="https://wa.me/9170447761611"
              target="_blank"
              rel="noreferrer"
              className="social"
              aria-label="WhatsApp"
            >
              ◌
            </a>

            <a href="tel:07447761611" className="phone">
              ☎ 074477 61611
            </a>

          </div>
        </div>
      </header>

      {/* =====================================================
          HERO
      ===================================================== */}

      <section
        id="home"
        className="hero-section"
        style={{
          backgroundImage: `
            linear-gradient(
              rgba(3, 40, 28, 0.84),
              rgba(3, 40, 28, 0.90)
            ),
            url(${slide.image})
          `,
        }}
      >

        <div className="hero-container">

          <div className="hero-content">

            <div className="location-badge">
              ● WADGAON SHERI, PUNE
            </div>

            <h1>
              {slide.title1}
              <br />
              <span>{slide.title2}</span>
            </h1>

            <div className="gold-line"></div>

            <p className="hero-marathi">
              {slide.subtitle}
            </p>

            <p className="hero-description">
              Authentic Maharashtrian home-style meals, made with
              fresh spices and served with love — just like home.
            </p>

            <div className="hero-buttons">

              <a href="#menu" className="primary-btn">
                🍴 Order Now
              </a>

              <a href="#menu" className="secondary-btn">
                View Menu →
              </a>

            </div>

            <div className="hero-rating">
              <span>★★★★★</span>
              <small>Authentic taste loved by food lovers</small>
            </div>

          </div>

          <div className="hero-image-area">

            <div className="hero-image-wrapper">

              <div
                className="hero-food"
                style={{
                  backgroundImage: `url(${slide.image})`,
                }}
              ></div>

              <div className="hero-circle-text">
                घरची
                <br />
                चव!
              </div>

            </div>

          </div>

        </div>

        <div className="slider-dots">
          {heroSlides.map((_, index) => (
            <button
              key={index}
              type="button"
              className={
                index === currentSlide ? "active" : ""
              }
              onClick={() => setCurrentSlide(index)}
              aria-label={`Go to slide ${index + 1}`}
            ></button>
          ))}
        </div>

      </section>

      {/* =====================================================
          INFO BAR
      ===================================================== */}

      <section className="info-bar">

        <div className="info-item">
          <div className="info-icon">◷</div>

          <div>
            <strong>11:00 AM – 11:00 PM</strong>
            <span>Open Everyday</span>
          </div>
        </div>

        <div className="info-item">
          <div className="info-icon">♧</div>

          <div>
            <strong>Veg & Non-Veg</strong>
            <span>Both Available</span>
          </div>
        </div>

        <div className="info-item">
          <div className="info-icon">⌖</div>

          <div>
            <strong>Wadgaon Sheri, Pune</strong>
            <span>Near Ramchandra Sabhagruha</span>
          </div>
        </div>

        <div className="info-item">
          <div className="info-icon">♧</div>

          <div>
            <strong>Takeaway & Delivery</strong>
            <span>On Swiggy & Zomato</span>
          </div>
        </div>

      </section>

      {/* =====================================================
          ABOUT / WHY KRUSHNAKALA
      ===================================================== */}

      <section id="about" className="about-section">

        <div className="section-heading">

          <span className="small-heading">
            WHY KRUSHNAKALA?
          </span>

          <h2>आमची ओळख</h2>

          <div className="heading-line"></div>

          <p>
            At Krushnakala Khanawal, we bring the soul of
            Maharashtrian home cooking to your plate — fresh,
            authentic, and made with love every single day.
          </p>

        </div>

        <div className="features">

          <div className="feature">
            <div className="feature-icon">✦</div>

            <h3>अस्सल महाराष्ट्रीयन चव</h3>

            <p>
              पारंपरिक पद्धतीने बनवलेले खानावळीचे जेवण.
            </p>
          </div>

          <div className="feature">
            <div className="feature-icon">♨</div>

            <h3>ताजे मसाले & ताजे साहित्य</h3>

            <p>
              गुणवत्तेशी तडजोड नाही, हीच आमची ओळख.
            </p>
          </div>

          <div className="feature">
            <div className="feature-icon">⌂</div>

            <h3>घरगुती स्वाद</h3>

            <p>
              आईच्या हातची चव तुमच्या ताटात.
            </p>
          </div>

          <div className="feature">
            <div className="feature-icon">♡</div>

            <h3>योग्य दर, भरपूर प्रेम</h3>

            <p>
              स्वादिष्ट जेवण, परवडणाऱ्या दरात आणि प्रेमाने.
            </p>
          </div>

        </div>

      </section>

      {/* =====================================================
          MENU
      ===================================================== */}

      <section id="menu" className="menu-section">

        <div className="section-heading dark">

          <span className="small-heading">
            OUR MENU
          </span>

          <h2>थाळीतली आपुलकी.</h2>

          <div className="heading-line"></div>

          <p>
            Traditional Maharashtrian dishes prepared fresh for you.
          </p>

        </div>

        <div className="menu-grid">

          {menuItems.map((item, index) => (
            <div className="menu-card" key={index}>

              <div className="menu-image">

                <img
                  src={item.image}
                  alt={item.name}
                />

                <span className="menu-tag">
                  {item.tag}
                </span>

                <span className="menu-caption">
                  {item.english}
                </span>

              </div>

              <div className="menu-card-content">

                <div className="menu-title-row">

                  <div>
                    <h3>{item.name}</h3>
                    <small>{item.english}</small>
                  </div>

                  <strong>₹{item.price}</strong>

                </div>

                <p>{item.description}</p>

                <button
                  type="button"
                  className="add-btn"
                  onClick={() => addToOrder(item)}
                >
                  ＋ Add to order
                </button>

              </div>

            </div>
          ))}

        </div>

        <a href="#menu" className="full-menu-btn">
          View Full Menu →
        </a>

      </section>

      {/* =====================================================
          SPECIAL THALIS
      ===================================================== */}

      <section className="thali-section">

        <div className="section-heading dark">

          <span className="small-heading">
            OUR SPECIAL
          </span>

          <h2>Special Thalis</h2>

          <div className="heading-line"></div>

        </div>

        <div className="thali-grid">

          {thalis.map((thali, index) => (
            <div className="thali-card" key={index}>

              {thali.best && (
                <div className="best-seller">
                  BEST SELLER
                </div>
              )}

              <span className="veg-label">
                {thali.type}
              </span>

              <div className="thali-image">

                <img
                  src={thali.image}
                  alt={thali.name}
                />

              </div>

              <div className="thali-content">

                <h3>{thali.name}</h3>

                <strong className="thali-price">
                  ₹{thali.price}
                </strong>

                <p>{thali.description}</p>

                <button
                  type="button"
                  className="thali-order-btn"
                  onClick={() =>
                    addToOrder({
                      name: thali.name,
                      price: thali.price,
                    })
                  }
                >
                  Order Now
                </button>

              </div>

            </div>
          ))}

        </div>

      </section>

      {/* =====================================================
          REVIEWS
      ===================================================== */}

      <section id="reviews" className="reviews-section">

        <div className="section-heading">

          <span className="small-heading red">
            WALL OF LOVE
          </span>

          <h2>Customer Reviews</h2>

          <div className="heading-line"></div>

        </div>

        <div className="review-slider">

          <button
            type="button"
            className="review-arrow"
            onClick={previousReview}
            aria-label="Previous review"
          >
            ←
          </button>

          <div className="review-card">

            <div className="quote">
              “
            </div>

            <div className="stars">
              ★★★★★
            </div>

            <p>
              “{review.text}”
            </p>

            <div className="review-author">

              <div className="author-circle">
                {review.name.charAt(0)}
              </div>

              <div>
                <strong>{review.name}</strong>
                <span>{review.source}</span>
              </div>

            </div>

          </div>

          <button
            type="button"
            className="review-arrow"
            onClick={nextReview}
            aria-label="Next review"
          >
            →
          </button>

        </div>

        <div className="review-dots">

          {reviews.map((_, index) => (
            <button
              key={index}
              type="button"
              className={
                index === currentReview ? "active" : ""
              }
              onClick={() => setCurrentReview(index)}
              aria-label={`Review ${index + 1}`}
            ></button>
          ))}

        </div>

      </section>

      {/* =====================================================
          GALLERY
      ===================================================== */}

      <section id="gallery" className="gallery-section">

        <div className="section-heading">

          <span className="small-heading">
            FROM OUR KITCHEN
          </span>

          <h2>आमच्या स्वयंपाकघरातून</h2>

          <div className="heading-line"></div>

          <p>
            A glimpse of the food, flavours and warmth
            that make Krushnakala special.
          </p>

        </div>

        <div className="gallery-grid">

          {galleryImages.map((item, index) => (
            <div
              className={`gallery-item gallery-item-${index + 1}`}
              key={index}
            >

              <img
                src={item.image}
                alt={item.title}
              />

              <div className="gallery-overlay">
                <span>{item.title}</span>
              </div>

            </div>
          ))}

        </div>

      </section>

      {/* =====================================================
          CONTACT
      ===================================================== */}

      <section id="contact" className="contact-section">

        <div className="contact-content">

          <div className="contact-intro">

            <div className="section-heading left">

              <span className="small-heading">
                GET IN TOUCH
              </span>

              <h2>भेट द्या, चव अनुभवा.</h2>

              <div className="heading-line"></div>

              <p>
                Come visit us for an authentic Maharashtrian meal
                prepared with the warmth of home.
              </p>

            </div>

          </div>

          <div className="contact-details">

            <div className="contact-item">

              <span className="contact-icon">⌖</span>

              <div>
                <strong>Our Address</strong>

                <p>
                  Shop No. 13, Ninad Society,
                  <br />
                  Somnath Nagar Rd,
                  <br />
                  Near Ramchandra Sabhagruha,
                  <br />
                  Wadgaon Sheri, Pune – 411014
                </p>
              </div>

            </div>

            <div className="contact-item">

              <span className="contact-icon">☎</span>

              <div>
                <strong>Call Us</strong>

                <a href="tel:07447761611">
                  074477 61611
                </a>
              </div>

            </div>

            <div className="contact-item">

              <span className="contact-icon">◷</span>

              <div>
                <strong>Opening Hours</strong>

                <p>
                  11:00 AM – 11:00 PM
                  <br />
                  Every Day
                </p>
              </div>

            </div>

          </div>

        </div>

      </section>

      {/* =====================================================
          FOOTER
      ===================================================== */}

      <footer className="footer">

        <div className="footer-grid">

          <div className="footer-brand">

            <a href="#home" className="logo">

              <div className="logo-circle">
                कु
              </div>

              <div className="logo-text">
                <strong>कृष्णकला</strong>
                <span>खानावळ</span>
              </div>

            </a>

            <p>
              अस्सल महाराष्ट्रीयन चव, आपल्या खानावळीची शान!
            </p>

            <div className="footer-socials">

              <a
                href="https://instagram.com"
                target="_blank"
                rel="noreferrer"
                aria-label="Instagram"
              >
                ◎
              </a>

              <a
                href="https://facebook.com"
                target="_blank"
                rel="noreferrer"
                aria-label="Facebook"
              >
                f
              </a>

              <a
                href="https://wa.me/9170447761611"
                target="_blank"
                rel="noreferrer"
                aria-label="WhatsApp"
              >
                ◌
              </a>

            </div>

          </div>

          <div className="footer-column">

            <h3>Quick Links</h3>

            <a href="#home">Home</a>
            <a href="#menu">Menu</a>
            <a href="#about">About Us</a>
            <a href="#reviews">Wall of Love</a>
            <a href="#gallery">Gallery</a>
            <a href="#contact">Contact Us</a>

          </div>

          <div className="footer-column">

            <h3>Contact Info</h3>

            <p>
              ⌖ Shop No. 13, Ninad Society,
              <br />
              Somnath Nagar Rd,
              <br />
              Near Ramchandra Sabhagruha,
              <br />
              Wadgaon Sheri,
              <br />
              Pune – 411014
            </p>

            <a href="tel:07447761611">
              ☎ 074477 61611
            </a>

            <p className="opening">
              ◷ 11:00 AM – 11:00 PM
              <br />
              (Everyday)
            </p>

          </div>

          <div className="footer-column">

            <h3>Order Online</h3>

            <a
              href="https://www.swiggy.com"
              target="_blank"
              rel="noreferrer"
              className="swiggy-btn"
            >
              Order on Swiggy
            </a>

            <a
              href="https://www.zomato.com"
              target="_blank"
              rel="noreferrer"
              className="zomato-btn"
            >
              Order on Zomato
            </a>

          </div>

        </div>

        <div className="footer-bottom">

          <span>
            © 2026 Krushnakala Khanawal. All Rights Reserved.
          </span>

          <span>
            Made with ♥ for food lovers
          </span>

        </div>

      </footer>

      {/* =====================================================
          FLOATING CART BUTTON
      ===================================================== */}

      <button
        type="button"
        className="cart-floating"
        onClick={() => setShowCart(true)}
        aria-label="Open order"
      >
        🛒 Order ({cart.length})
      </button>

      {/* =====================================================
          CART PANEL
      ===================================================== */}

      {showCart && (
        <div
          className="cart-overlay"
          onClick={(e) => {
            if (e.target === e.currentTarget) {
              setShowCart(false);
            }
          }}
        >

          <div className="cart-panel">

            <button
              type="button"
              className="cart-close"
              onClick={() => setShowCart(false)}
              aria-label="Close cart"
            >
              ×
            </button>

            <h2>Your Order</h2>

            {cart.length === 0 ? (
              <div className="empty-cart">

                <div className="empty-cart-icon">
                  🛒
                </div>

                <p>Your order is empty.</p>

                <button
                  type="button"
                  onClick={() => setShowCart(false)}
                >
                  Browse Menu
                </button>

              </div>
            ) : (
              <>
                <div className="cart-items">

                  {cart.map((item, index) => (
                    <div
                      className="cart-item"
                      key={`${item.name}-${index}`}
                    >

                      <div>
                        <strong>{item.name}</strong>
                        <span>₹{item.price}</span>
                      </div>

                      <button
                        type="button"
                        onClick={() =>
                          removeFromOrder(index)
                        }
                      >
                        Remove
                      </button>

                    </div>
                  ))}

                </div>

                <div className="cart-total">

                  <span>Total</span>

                  <strong>₹{total}</strong>

                </div>

                <a
                  href="tel:07447761611"
                  className="checkout-btn"
                >
                  ☎ Call to Order
                </a>

              </>
            )}

          </div>

        </div>
      )}

    </div>
  );
}

{/* ================= SIGNATURE DISHES ================= */}
<section className="signature-dishes" id="signature-dishes">
  <div className="section-heading">
    <span>SIGNATURE DISHES</span>
    <h2>खास आमच्या खानावळीतली!</h2>
    <div className="heading-line"></div>
  </div>

  <div className="dish-grid">

    <div className="dish-card">
      <div className="dish-image">
        <img src="/image/chicken-kolhapuri.jpg" alt="Chicken Kolhapuri" />
        <div className="rating">★ 4.8</div>
      </div>

      <div className="dish-info">
        <h3>Chicken Kolhapuri</h3>
        <span className="price">₹220</span>

        <button className="order-btn">
          <span>＋</span> Add / Order
        </button>
      </div>
    </div>

    <div className="dish-card">
      <div className="dish-image">
        <img src="/image/mutton-handi.jpg" alt="Mutton Handi" />
        <div className="rating">★ 4.9</div>
      </div>

      <div className="dish-info">
        <h3>Mutton Handi</h3>
        <span className="price">₹350</span>

        <button className="order-btn">
          <span>＋</span> Add / Order
        </button>
      </div>
    </div>

    <div className="dish-card">
      <div className="dish-image">
        <img src="/image/pithala-bhakri.jpg" alt="Pithala Bhakri" />
        <div className="rating">★ 4.7</div>
      </div>

      <div className="dish-info">
        <h3>Pithala Bhakri</h3>
        <span className="price">₹120</span>

        <button className="order-btn">
          <span>＋</span> Add / Order
        </button>
      </div>
    </div>

    <div className="dish-card">
      <div className="dish-image">
        <img src="/image/chicken-fry.jpg" alt="Chicken Fry" />
        <div className="rating">★ 4.8</div>
      </div>

      <div className="dish-info">
        <h3>Chicken Fry</h3>
        <span className="price">₹240</span>

        <button className="order-btn">
          <span>＋</span> Add / Order
        </button>
      </div>
    </div>

  </div>
</section>

{/* ================= GALLERY ================= */}
<section className="gallery-section" id="gallery">

  <div className="gallery-heading">
    <span>GALLERY</span>

    <h2>Moments &amp; Memories</h2>

    <div className="gallery-line"></div>

    <p>
      A glimpse of our food, our kitchen, and the happy faces of our guests.
    </p>
  </div>

  <div className="gallery-grid">

    <div className="gallery-item">
      <img
        src="/image/gallery-1.jpg"
        alt="Preparing traditional Indian food"
      />
      <div className="gallery-overlay">
        Hands preparing an Indian dish with spices in a pan
      </div>
    </div>

    <div className="gallery-item">
      <img
        src="/image/gallery-2.jpg"
        alt="Fresh Bhakri"
      />
    </div>

    <div className="gallery-item">
      <img
        src="/image/gallery-3.jpg"
        alt="Mutton dish"
      />
    </div>

    <div className="gallery-item">
      <img
        src="/image/gallery-4.jpg"
        alt="Indian spices"
      />
    </div>

    <div className="gallery-item">
      <img
        src="/image/gallery-5.jpg"
        alt="Bhakri"
      />
    </div>

    <div className="gallery-item">
      <img
        src="/image/gallery-6.jpg"
        alt="Maharashtrian curry"
      />
    </div>

  </div>

</section>

{/* ==================== GALLERY ==================== */}
<section id="gallery" className="gallery-section">

  <div className="gallery-heading">
    <span className="section-label">GALLERY</span>

    <h2>Moments &amp; Memories</h2>

    <div className="gold-line"></div>

    <p>
      A glimpse of our food, our kitchen, and the happy faces of our guests.
    </p>
  </div>

  <div className="gallery-grid">

    {/* Gallery Image 1 */}
    <div className="gallery-item">
      <img
        src="/image/gallery-1.jpg"
        alt="Hands preparing an Indian dish with spices in a pan"
      />
      <div className="gallery-overlay">
        <span>Hands preparing an Indian dish with spices in a pan</span>
      </div>
    </div>

    {/* Gallery Image 2 */}
    <div className="gallery-item">
      <img
        src="/image/gallery-2.jpg"
        alt="Freshly prepared Bhakri"
      />
    </div>

    {/* Gallery Image 3 */}
    <div className="gallery-item">
      <img
        src="/image/gallery-3.jpg"
        alt="Traditional Maharashtrian mutton dish"
      />
    </div>

    {/* Gallery Image 4 */}
    <div className="gallery-item">
      <img
        src="/image/gallery-4.jpg"
        alt="Fresh Indian spices"
      />
    </div>

    {/* Gallery Image 5 */}
    <div className="gallery-item">
      <img
        src="/image/gallery-5.jpg"
        alt="Traditional Bhakri"
      />
    </div>

    {/* Gallery Image 6 */}
    <div className="gallery-item">
      <img
        src="/image/gallery-6.jpg"
        alt="Maharashtrian curry"
      />
    </div>

  </div>

</section>
export default App;