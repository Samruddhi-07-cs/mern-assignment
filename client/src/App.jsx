import React, { useEffect, useState } from "react";
import "./App.css";

const IMAGE = "/image/";

const dishes = [
  {
    name: "Chicken Kolhapuri",
    price: 220,
    rating: "4.8",
    image: `${IMAGE}chicken-kolhapuri.jpg`,
  },
  {
    name: "Mutton Handi",
    price: 350,
    rating: "4.9",
    image: `${IMAGE}mutton-handi.jpg`,
  },
  {
    name: "Pithala Bhakri",
    price: 120,
    rating: "4.7",
    image: `${IMAGE}pithala-bhakri.jpg`,
  },
  {
    name: "Chicken Fry",
    price: 240,
    rating: "4.8",
    image: `${IMAGE}chicken-fry.jpg`,
  },
];

const thalis = [
  {
    name: "Chicken Thali",
    price: 280,
    image: `${IMAGE}chicken-thali.jpg`,
    description: "Authentic Maharashtrian chicken thali.",
  },
  {
    name: "Mutton Thali",
    price: 380,
    image: `${IMAGE}mutton-thali.jpg`,
    description: "Rich and traditional mutton thali.",
  },
  {
    name: "Special Maswadi Thali",
    price: 250,
    image: `${IMAGE}special-maswadi-thali.jpg`,
    description: "Our special Maharashtrian favourite.",
  },
  {
    name: "Veg Thali",
    price: 180,
    image: `${IMAGE}veg-thali.jpg`,
    description: "Complete homestyle vegetarian meal.",
  },
  {
    name: "Egg Thali",
    price: 210,
    image: `${IMAGE}egg-thali.jpg`,
    description: "Delicious egg-based Maharashtrian meal.",
  },
];

const gallery = [
  {
    image: `${IMAGE}gallery-1_files/pexels-photo-15820586.jpg`,
    title: "Traditional Maharashtrian Flavours",
  },
  {
    image: `${IMAGE}gallery-1_files/pexels-photo-17223837.jpg`,
    title: "Freshly Prepared Every Day",
  },
  {
    image: `${IMAGE}gallery-1_files/pexels-photo-29685045.jpg`,
    title: "Authentic Thali Experience",
  },
  {
    image: `${IMAGE}gallery-1_files/pexels-photo-37911515.jpg`,
    title: "A Feast of Local Flavours",
  },
  {
    image: `${IMAGE}gallery-1_files/pexels-photo-15820586(1).jpg`,
    title: "Made With Love",
  },
  {
    image: `${IMAGE}gallery-1_files/pexels-photo-18698233.jpg`,
    title: "A Taste Worth Remembering",
  },
];

const reviews = [
  {
    name: "Rahul Patil",
    text: "Authentic Maharashtrian taste and very homely food. The thali was excellent.",
    rating: "5.0",
  },
  {
    name: "Sneha Joshi",
    text: "Loved the traditional flavours. Fresh food, generous portions and great service.",
    rating: "4.9",
  },
  {
    name: "Amit Deshmukh",
    text: "One of the best places for proper Maharashtrian food in Pune.",
    rating: "4.8",
  },
];

const heroSlides = [
    {
      title1: "अस्सल चव,",
      title2: "आपल्या खानावळीची!",
      marathi:
        "घरील्यासारख्या चवीचे जेवण, आता तुमच्या शहरात — कृष्णकला खानावळ.",
      english:
        "Authentic Maharashtrian home-style meals, made with fresh spices and served with love — just like home.",
      image: `${IMAGE}gallery-1_files/pexels-photo-29684989.jpg`,
    },
    {
      title1: "घरची चव,",
      title2: "मनापासून!",
      marathi:
        "ताजे मसाले, पारंपरिक पाककृती आणि प्रेमाने बनवलेले महाराष्ट्रीय जेवण.",
      english:
        "Traditional Maharashtrian recipes prepared fresh every day with authentic flavours.",
      image: `${IMAGE}gallery-1_files/pexels-photo-17223837.jpg`,
    },
    {
      title1: "महाराष्ट्राची",
      title2: "चव!",
      marathi:
        "पिढ्यान् पिढ्या जपलेली चव आणि अस्सल महाराष्ट्रीय आदरातिथ्य.",
      english:
        "Discover authentic Maharashtrian flavours made with traditional recipes.",
      image: `${IMAGE}gallery-1_files/pexels-photo-15820586.jpg`,
    },
  ];

function App() {
  const [cart, setCart] = useState([]);
  const [activeSlide, setActiveSlide] = useState(0);
  const [menuOpen, setMenuOpen] = useState(false);
  const [currentReview, setCurrentReview] = useState(0);

  const currentHero = heroSlides[activeSlide];
  const nextReview = () => {
  setCurrentReview(
    (prev) => (prev + 1) % reviews.length
  );
};

const previousReview = () => {
  setCurrentReview(
    (prev) => (prev - 1 + reviews.length) % reviews.length
  );
};

  // Automatically change the hero slide every 5 seconds
  useEffect(() => {
    const timer = setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % heroSlides.length);
    }, 5000);

    return () => clearInterval(timer);
  }, []);

  const addToCart = (item) => {
    setCart((prev) => [...prev, item]);
  };

  const scrollToSection = (id) => {
    setMenuOpen(false);

    const element = document.getElementById(id);

    if (element) {
      element.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }
  };

  return (
    <div className="app">

      {/* =====================================================
          NAVBAR
      ====================================================== */}
      <header className="navbar">
        <div className="navbar-inner">

          <button
            className="brand"
            onClick={() => scrollToSection("home")}
          >
            <div className="brand-logo">
              <span>कृ</span>
            </div>

            <div className="brand-text">
              <strong>कृष्णकला</strong>
              <small>खानावळ</small>
            </div>
          </button>

          <nav className={`nav-links ${menuOpen ? "show" : ""}`}>
            <button onClick={() => scrollToSection("home")}>
              <span>⌂</span>
              Home
            </button>

            <button onClick={() => scrollToSection("menu")}>
              <span>🍴</span>
              Menu
            </button>

            <button onClick={() => scrollToSection("about")}>
              <span>ⓘ</span>
              About Us
            </button>

            <button onClick={() => scrollToSection("reviews")}>
              <span>♡</span>
              Wall of Love
            </button>

            <button onClick={() => scrollToSection("contact")}>
              <span>✉</span>
              Contact Us
            </button>
          </nav>

          <div className="nav-right">
            <a
              className="social-circle"
              href="https://www.instagram.com/"
              target="_blank"
              rel="noreferrer"
              aria-label="Instagram"
            >
              ◎
            </a>

            <a
              className="social-circle"
              href="https://www.facebook.com/"
              target="_blank"
              rel="noreferrer"
              aria-label="Facebook"
            >
              f
            </a>

            <a
              className="social-circle"
              href="https://wa.me/917447761611"
              target="_blank"
              rel="noreferrer"
              aria-label="WhatsApp"
            >
              ◌
            </a>

            <a className="call-button" href="tel:07447761611">
              ☎ 074477 61611
            </a>
          </div>

          <button
            className="mobile-menu"
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            ☰
          </button>

        </div>
      </header>


      {/* =====================================================
          1. HERO — ASSAL CHAV APLYA KHANAVALICHI
      ====================================================== */}
      <section
        id="home"
        className="hero-section"
        style={{
          backgroundImage: `linear-gradient(90deg, rgba(0,45,31,.97) 0%, rgba(0,55,38,.88) 42%, rgba(0,45,31,.48) 100%), url("${currentHero.image}")`,
        }}
      >

        <div className="hero-background-circle"></div>

        <div className="hero-inner">

          <div className="hero-content">

            <div className="location-badge">
              <span>●</span>
              WADGAON SHERI, PUNE
            </div>

            <h1>
              <span>{currentHero.title1}</span>
              <strong>{currentHero.title2}</strong>
            </h1>

            <div className="gold-divider"></div>

            <p className="hero-marathi">
              {currentHero.marathi}
            </p>

            <p className="hero-english">
              {currentHero.english}
            </p>

            <div className="hero-buttons">

              <button
                className="primary-button"
                onClick={() => scrollToSection("menu")}
              >
                🍴 &nbsp; Order Now
              </button>

              <button
                className="outline-button"
                onClick={() => scrollToSection("menu")}
              >
                View Menu
              </button>

            </div>

            <div className="hero-rating">
              <span>★ ★ ★ ★ ★</span>
              <small>4.9/5 • Loved by food lovers</small>
            </div>

          </div>


          <div className="hero-image-area">

            <div
              className="hero-image-ring"
              key={activeSlide}
            >
              <img
                src={currentHero.image}
                alt="Maharashtrian food"
              />
            </div>

            <div className="hero-round-badge">
              घरची
              <br />
              चव!
            </div>

          </div>

        </div>


        <div className="slider-dots">

          {heroSlides.map((_, index) => (
            <button
              key={index}
              className={activeSlide === index ? "active" : ""}
              onClick={() => setActiveSlide(index)}
              aria-label={`Slide ${index + 1}`}
            ></button>
          ))}

        </div>

      </section>


      {/* =====================================================
          QUICK INFORMATION STRIP
      ====================================================== */}
      <section className="info-strip">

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


      {/* ================= ABOUT / WHY KRUSHNAKALA ================= */}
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

      <h3>ताजे मसाले &amp; ताजे साहित्य</h3>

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
          3. SIGNATURE DISHES
      ====================================================== */}
      <section id="menu" className="signature-section">

        <div className="section-heading dark-heading">

          <span>SIGNATURE DISHES</span>

          <h2>
            खास आमच्या खानावळीतली!
          </h2>

          <div className="heading-line"></div>

          <p>
            अस्सल चवीचे पदार्थ, ताजे साहित्य आणि
            पारंपरिक महाराष्ट्रीय पाककृती.
          </p>

        </div>


        <div className="dish-grid">

          {dishes.map((dish) => (
            <article className="dish-card" key={dish.name}>

              <div className="dish-image">

                <img
                  src={dish.image}
                  alt={dish.name}
                />

                <div className="dish-rating">
                  ★ {dish.rating}
                </div>

              </div>

              <div className="dish-body">

                <div className="dish-name-price">
                  <h3>{dish.name}</h3>
                  <strong>₹{dish.price}</strong>
                </div>

                <button
                  className="add-button"
                  onClick={() => addToCart(dish)}
                >
                  ＋ &nbsp; Add / Order
                </button>

              </div>

            </article>
          ))}

        </div>

      </section>


     {/* ================= SPECIAL THALIS ================= */}
<section className="thali-section" id="thalis">

  <div className="thali-header">
    <span>OUR SPECIAL</span>

    <h2>Special Thalis</h2>

    <div className="thali-line"></div>
  </div>


  <div className="thali-container">

    {/* Chicken Thali */}
    <div className="thali-card nonveg">

      <div className="thali-image">
        <img
          src="/image/chicken-thali.jpg"
          alt="Chicken Thali"
        />

        <span className="food-badge nonveg-badge">
          NON-VEG
        </span>
      </div>

      <h3>Chicken Thali</h3>

      <div className="thali-price">
        ₹210
      </div>

      <p>
        Chicken, Rassa, Bhakri, Rice & Salad
      </p>

      <button
        className="thali-order"
        type="button"
        onClick={() =>
          addToCart({
            name: "Chicken Thali",
            price: 210,
          })
        }
      >
        Order Now
      </button>

    </div>


    {/* Mutton Thali */}
    <div className="thali-card nonveg">

      <div className="thali-image">
        <img
          src="/image/mutton-thali.jpg"
          alt="Mutton Thali"
        />

        <span className="food-badge nonveg-badge">
          NON-VEG
        </span>
      </div>

      <h3>Mutton Thali</h3>

      <div className="thali-price">
        ₹350
      </div>

      <p>
        Mutton, Rassa, Bhakri, Rice & Salad
      </p>

      <button
        className="thali-order"
        type="button"
        onClick={() =>
          addToCart({
            name: "Mutton Thali",
            price: 350,
          })
        }
      >
        Order Now
      </button>

    </div>


    {/* Special Maswadi Thali */}
    <div className="thali-card veg best">

      <div className="thali-image">

        <img
          src="/image/maswadi-thali.jpg"
          alt="Special Maswadi Thali"
        />

        <span className="best-seller">
          BEST SELLER
        </span>

        <span className="food-badge veg-badge">
          VEG
        </span>

      </div>

      <h3>
        Special Maswadi
        <br />
        Thali
      </h3>

      <div className="thali-price">
        ₹270
      </div>

      <p>
        Maswadi, Rassa, Bhakri,
        Kharda, Rice & Salad
      </p>

      <button
        className="thali-order"
        type="button"
        onClick={() =>
          addToCart({
            name: "Special Maswadi Thali",
            price: 270,
          })
        }
      >
        Order Now
      </button>

    </div>


    {/* Veg Thali */}
    <div className="thali-card veg">

      <div className="thali-image">

        <img
          src="/image/veg-thali.jpg"
          alt="Veg Thali"
        />

        <span className="food-badge veg-badge">
          VEG
        </span>

      </div>

      <h3>Veg Thali</h3>

      <div className="thali-price">
        ₹120
      </div>

      <p>
        3 Sabji, Dal, Rice, Bhakri,
        Papad, Salad
      </p>

      <button
        className="thali-order"
        type="button"
        onClick={() =>
          addToCart({
            name: "Veg Thali",
            price: 120,
          })
        }
      >
        Order Now
      </button>

    </div>


    {/* Egg Thali */}
    <div className="thali-card egg">

      <div className="thali-image">

        <img
          src="/image/egg-thali.jpg"
          alt="Egg Thali"
        />

        <span className="food-badge egg-badge">
          EGG
        </span>

      </div>

      <h3>Egg Thali</h3>

      <div className="thali-price">
        ₹210
      </div>

      <p>
        Egg Curry, Bhakri, Rice,
        Rassa & Salad
      </p>

      <button
        className="thali-order"
        type="button"
        onClick={() =>
          addToCart({
            name: "Egg Thali",
            price: 210,
          })
        }
      >
        Order Now
      </button>

    </div>

  </div>


  {/* View Full Menu */}
  <a
    href="#menu"
    className="full-menu-thali-btn"
  >
    View Full Menu
    <span>→</span>
  </a>

</section>

      {/* ================= REVIEWS ================= */}
<section id="reviews" className="reviews-section">

  <div className="section-heading">

    <span className="small-heading red">
      WALL OF LOVE
    </span>

    <h2>Customer Reviews</h2>

    <div className="heading-line"></div>

  </div>


  <div className="reviews-carousel">

    <button
      type="button"
      className="review-arrow"
      onClick={previousReview}
      aria-label="Previous review"
    >
      ←
    </button>


    <div className="reviews-track">

      {[-2, -1, 0, 1, 2].map((offset) => {

        const reviewIndex =
          (currentReview + offset + reviews.length) %
          reviews.length;

        const item = reviews[reviewIndex];

        return (
          <div
            key={`${currentReview}-${offset}`}
            className={`review-card ${
              offset === 0
                ? "review-center"
                : offset === -1
                ? "review-left"
                : offset === 1
                ? "review-right"
                : offset === -2
                ? "review-far-left"
                : "review-far-right"
            }`}
          >

            <div className="quote">
              “
            </div>

            <div className="stars">
              ★★★★★
            </div>

            <p>
              “{item.text}”
            </p>


            <div className="review-author">

              <div className="author-circle">
                {item.name.charAt(0)}
              </div>

              <div>
                <strong>
                  {item.name}
                </strong>

                <span>
                  {item.source}
                </span>
              </div>

            </div>

          </div>
        );

      })}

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


  {/* Dots */}

  <div className="review-dots">

    {reviews.map((_, index) => (
      <button
        key={index}
        type="button"
        className={
          index === currentReview
            ? "active"
            : ""
        }
        onClick={() => setCurrentReview(index)}
        aria-label={`Review ${index + 1}`}
      />
    ))}

  </div>

</section>


      {/* =====================================================
          6. GALLERY — MOMENTS & MEMORIES
      ====================================================== */}
      <section id="gallery" className="gallery-section">

        <div className="section-heading">

          <span>GALLERY</span>

          <h2>
            Moments & Memories
          </h2>

          <div className="heading-line"></div>

          <p>
            A glimpse of our food, our kitchen,
            and the happy faces of our guests.
          </p>

        </div>


        <div className="gallery-grid">

          {gallery.map((item, index) => (
            <div
              className={`gallery-item gallery-${index + 1}`}
              key={item.image}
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
          6. GALLERY — MOMENTS & MEMORIES
      ====================================================== */}

      <section id="gallery" className="gallery-section">

        <div className="section-heading">

          <span>GALLERY</span>

          <h2>
            Moments & Memories
          </h2>

          <div className="heading-line"></div>

          <p>
            A glimpse of our food, our kitchen,
            and the happy faces of our guests.
          </p>

        </div>


        <div className="gallery-grid">

          {gallery.map((item, index) => (

            <div
              className={`gallery-item gallery-${index + 1}`}
              key={item.image}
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


      {/* ================= FOOTER ================= */}

      <footer id="contact" className="footer">

        <div className="footer-container">

          {/* BRAND */}

          <div className="footer-brand">

            <div className="footer-logo">

              <div className="footer-logo-circle">
                कृ
              </div>

              <div className="footer-logo-text">
                <h2>कृष्णकला</h2>
                <span>खानावळ</span>
              </div>

            </div>

            <p className="footer-tagline">
              अस्सल महाराष्ट्रीयन चव, आपल्या खानावळीची शान!
            </p>

            <div className="footer-social">

              <a href="#" aria-label="Instagram">
                <i className="fa-brands fa-instagram"></i>
              </a>

              <a href="#" aria-label="Facebook">
                <i className="fa-brands fa-facebook-f"></i>
              </a>

              <a href="#" aria-label="WhatsApp">
                <i className="fa-brands fa-whatsapp"></i>
              </a>

            </div>

          </div>


          {/* QUICK LINKS */}

          <div className="footer-column">

            <h3>Quick Links</h3>

            <a href="#home">Home</a>
            <a href="#menu">Menu</a>
            <a href="#about">About Us</a>
            <a href="#reviews">Wall of Love</a>
            <a href="#gallery">Gallery</a>
            <a href="#contact">Contact Us</a>

          </div>


          {/* CONTACT INFO */}

          <div className="footer-column footer-contact">

            <h3>Contact Info</h3>

            <div className="contact-row">

              <i className="fa-solid fa-location-dot"></i>

              <p>
                Shop No. 13, Ninad Society,<br />
                Somnath Nagar Rd,<br />
                Near Ramchandra Sabhagruha,<br />
                Wadgaon Sheri,<br />
                Pune – 411014
              </p>

            </div>

            <div className="contact-row">

              <i className="fa-solid fa-phone"></i>

              <a href="tel:07447761611">
                074477 61611
              </a>

            </div>

            <div className="contact-row timing">

              <i className="fa-regular fa-clock"></i>

              <span>
                11:00 AM – 11:00 PM (Everyday)
              </span>

            </div>

          </div>


          {/* ORDER ONLINE */}

          <div className="footer-column footer-order">

            <h3>Order Online</h3>

            <a
              href="https://www.swiggy.com/city/pune/krushnakala-khanawal-somnath-nagar-wadgaon-sheri-rest394642"
              className="order-btn swiggy-btn"
              target="_blank"
              rel="noopener noreferrer"
            >
              Order on Swiggy
            </a>

            <a
              href="#"
              className="order-btn zomato-btn"
            >
              Order on Zomato
            </a>

          </div>

        </div>


        {/* COPYRIGHT */}

        <div className="footer-bottom">

          <p>
            © 2026 Krushnakala Khanawal. All Rights Reserved.
          </p>

          <p>
            Made with <span>♥</span> for food lovers
          </p>

        </div>

      </footer>

      {/* =====================================================
          FLOATING CART
      ====================================================== */}
      <button
        className="floating-cart"
        onClick={() =>
          alert(
            cart.length
              ? `${cart.length} item(s) added to your order.`
              : "Your cart is empty."
          )
        }
      >
        🛒
        <span>Order ({cart.length})</span>
      </button>

    </div>
  );
}

export default  App ;