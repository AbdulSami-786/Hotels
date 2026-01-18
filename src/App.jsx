import React, { useState, useEffect } from 'react';
import { 
  FaPhoneAlt, FaEnvelope, FaBars, FaTimes, FaMapMarkerAlt,
  FaBed, FaUser, FaRulerCombined, FaWifi, FaCoffee,
  FaSwimmingPool, FaSpa, FaDumbbell, FaParking, FaGlassCheers,
  FaConciergeBell, FaShuttleVan, FaCalendarAlt, FaChevronDown,
  FaFacebookF, FaTwitter, FaInstagram, FaTripadvisor, FaYoutube,
  FaArrowLeft, FaArrowRight, FaStar, FaCheck, FaCrown,
  FaPalette, FaMountain, FaUmbrellaBeach, FaCamera,
  FaHeart, FaShare, FaBookmark, FaFire, FaGem,
  FaCouch, FaHome, FaUtensils, FaSun, FaMoon,
  FaTree, FaWater, FaLandmark, FaHotel, FaKey
} from 'react-icons/fa';
import DatePicker from 'react-datepicker';
import "react-datepicker/dist/react-datepicker.css";
import './App.css';

function App() {
  return (
    <div className="App">
      <Header />
      <Hero />
      <Rooms />
      <Amenities />
      <Gallery />
      <BookingForm />
      <Testimonials />
      <Events />
      <Footer />
    </div>
  );
}

// Header Component with Animations
const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      <div className="top-bar animate-slide-down">
        <div className="container">
          <div className="top-bar-content">
            <div className="contact-info">
              <span className="contact-item animate-fade-in" style={{animationDelay: '0.1s'}}>
                <FaPhoneAlt className="icon pulse" /> +966 12 345 6789
              </span>
              <span className="contact-item animate-fade-in" style={{animationDelay: '0.2s'}}>
                <FaEnvelope className="icon" /> info@alsultanhotel.com
              </span>
              <span className="contact-item animate-fade-in" style={{animationDelay: '0.3s'}}>
                <FaMapMarkerAlt className="icon" /> King Fahd Road, Riyadh
              </span>
            </div>
            <div className="language-selector animate-fade-in" style={{animationDelay: '0.4s'}}>
              <select>
                <option>EN</option>
                <option>AR</option>
                <option>FR</option>
              </select>
            </div>
          </div>
        </div>
      </div>

      <header className={`header ${scrolled ? 'scrolled' : ''}`}>
        <div className="container">
          <div className="header-content">
            <div className="logo animate-scale-in">
              <h1 className="logo-text">
                <span className="arabic-logo">فندق السلطان الفاخر</span>
                <span className="english-logo">
                  <FaCrown className="crown-icon spin-slow" />
                  Al-Sultan Luxury Hotel
                  <FaCrown className="crown-icon spin-slow-reverse" />
                </span>
              </h1>
            </div>

            <nav className={`nav ${isMenuOpen ? 'mobile-open' : ''}`}>
              <ul className="nav-list">
                <li><a href="#home" className="nav-link hover-glow">Home</a></li>
                <li><a href="#rooms" className="nav-link hover-glow">Rooms & Suites</a></li>
                <li><a href="#amenities" className="nav-link hover-glow">Amenities</a></li>
                <li><a href="#gallery" className="nav-link hover-glow">Gallery</a></li>
                <li><a href="#dining" className="nav-link hover-glow">Dining</a></li>
                <li><a href="#events" className="nav-link hover-glow">Events</a></li>
                <li><button className="btn book-btn float-animation">Book Now</button></li>
              </ul>
            </nav>

            <button className="menu-button rotate-animation" onClick={() => setIsMenuOpen(!isMenuOpen)}>
              {isMenuOpen ? <FaTimes /> : <FaBars />}
            </button>
          </div>
        </div>
      </header>
    </>
  );
};

// Hero Component with Enhanced Animations
const Hero = () => {
  const [currentFeature, setCurrentFeature] = useState(0);
  
  const features = [
    "Arabian Hospitality", "Luxury Suites", "Fine Dining", "Spa & Wellness"
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentFeature((prev) => (prev + 1) % features.length);
    }, 3000);
    return () => clearInterval(interval);
  }, [features.length]);

  return (
    <section id="home" className="hero">
      <div className="hero-content">
        <div className="floating-elements">
          <div className="floating-icon icon1"><FaHotel /></div>
          <div className="floating-icon icon2"><FaStar /></div>
          <div className="floating-icon icon3"><FaTree /></div>
          <div className="floating-icon icon4"><FaGem /></div>
        </div>
        
        <div className="container">
          <div className="text-content">
            <h3 className="welcome-text typing-animation">Experience Arabian Luxury</h3>
            <h1 className="main-title">
              Welcome to <span className="highlight-text">Al-Sultan</span>
              <br />
              <span className="feature-text">
                {features[currentFeature]}
                <span className="cursor">|</span>
              </span>
            </h1>
            <p className="subtitle fade-in-up" style={{animationDelay: '0.5s'}}>
              Where traditional Arabian hospitality meets modern luxury in the heart of Riyadh
            </p>
            <div className="button-group fade-in-up" style={{animationDelay: '0.7s'}}>
              <a href="#rooms" className="btn btn-glow">Explore Rooms</a>
              <a href="#booking" className="btn btn-outline btn-shimmer">Book Your Stay</a>
            </div>
          </div>
        </div>
        
        <div className="scroll-indicator bounce">
          <div className="mouse">
            <div className="wheel"></div>
          </div>
          <span>Scroll Down</span>
        </div>
      </div>
      
      <div className="features">
        <div className="container">
          <div className="feature-grid">
            {[
              { icon: <FaConciergeBell />, title: '24/7 Concierge', desc: 'Personalized service around the clock' },
              { icon: <FaGlassCheers />, title: 'Fine Dining', desc: 'Authentic Arabian & international cuisine' },
              { icon: <FaSpa />, title: 'Luxury Spa', desc: 'Traditional hammam and wellness treatments' },
              { icon: <FaSwimmingPool />, title: 'Pool & Wellness', desc: 'Indoor and outdoor pools with panoramic views' }
            ].map((feature, index) => (
              <div key={index} className="feature-item hover-float" style={{animationDelay: `${0.1 * index}s`}}>
                <div className="feature-icon rotate-on-hover">
                  {feature.icon}
                </div>
                <h3>{feature.title}</h3>
                <p>{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

// Rooms Component with Enhanced Animations
const Rooms = () => {
  const rooms = [
    {
      id: 1,
      name: 'Deluxe Room',
      arabicName: 'غرفة ديلوكس',
      description: 'Elegant room with traditional Arabian decor and modern amenities',
      size: '45 m²',
      guests: '2 Adults',
      beds: '1 King Bed',
      price: 'SAR 850',
      rating: 4.8,
      image: 'https://images.unsplash.com/photo-1611892440504-42a792e24d32?ixlib=rb-4.0.3&auto=format&fit=crop&w=1470&q=80',
      features: ['Free WiFi', 'Breakfast', 'Mini Bar', 'Smart TV']
    },
    {
      id: 2,
      name: 'Executive Suite',
      arabicName: 'جناح تنفيذي',
      description: 'Spacious suite with separate living area and Arabian architectural details',
      size: '75 m²',
      guests: '3 Adults',
      beds: '1 King Bed + 1 Sofa Bed',
      price: 'SAR 1,250',
      rating: 4.9,
      image: 'https://images.unsplash.com/photo-1566665797739-1674de7a421a?ixlib=rb-4.0.3&auto=format&fit=crop&w=1374&q=80',
      features: ['Butler Service', 'Private Lounge', 'Jacuzzi', 'City View']
    },
    {
      id: 3,
      name: 'Royal Suite',
      arabicName: 'جناح ملكي',
      description: 'Luxurious suite with panoramic views, private dining and butler service',
      size: '120 m²',
      guests: '4 Adults',
      beds: '2 King Beds',
      price: 'SAR 2,500',
      rating: 5.0,
      image: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?ixlib=rb-4.0.3&auto=format&fit=crop&w=1558&q=80',
      features: ['Private Terrace', 'Butler Service', 'Wine Cellar', 'Home Theater']
    },
    {
      id: 4,
      name: 'Presidential Palace',
      arabicName: 'قصر رئاسي',
      description: 'Ultimate luxury with private pool, terrace and dedicated staff',
      size: '250 m²',
      guests: '6 Adults',
      beds: '3 King Beds',
      price: 'SAR 5,000',
      rating: 5.0,
      image: 'https://images.unsplash.com/photo-1590490360182-c33d57733427?ixlib=rb-4.0.3&auto=format&fit=crop&w=1374&q=80',
      features: ['Private Pool', 'Personal Chef', 'Cinema Room', 'Helipad Access']
    }
  ];

  const [activeRoom, setActiveRoom] = useState(null);

  return (
    <section id="rooms" className="rooms-section">
      <div className="container">
        <div className="section-title">
          <h2 className="title-glow">Rooms & Suites</h2>
          <p className="section-subtitle arabic-font fade-in">استمتع بإقامة فاخرة في غرفنا وجناحنا الفاخرة</p>
          <div className="title-decoration">
            <FaKey className="camel-icon swing" />
            <div className="decoration-line"></div>
          </div>
        </div>
        
        <div className="rooms-grid">
          {rooms.map((room, index) => (
            <div 
              key={room.id} 
              className={`room-card ${activeRoom === room.id ? 'active' : ''}`}
              onMouseEnter={() => setActiveRoom(room.id)}
              onMouseLeave={() => setActiveRoom(null)}
              style={{animationDelay: `${0.2 * index}s`}}
            >
              <div className="image-container">
                <img src={room.image} alt={room.name} className="zoom-on-hover" />
                <div className="price-tag float-animation">
                  {room.price} <span className="per-night">/ night</span>
                </div>
                <div className="rating-badge">
                  <FaStar className="star-icon twinkle" />
                  <span>{room.rating}</span>
                </div>
                <div className="feature-badge">
                  <FaFire className="fire-icon" /> Popular
                </div>
              </div>
              
              <div className="room-content">
                <div className="room-header">
                  <h3 className="room-name">{room.name}</h3>
                  <p className="arabic-name">{room.arabicName}</p>
                  <div className="room-tags">
                    <span className="room-tag"><FaCheck /> Best Seller</span>
                    <span className="room-tag"><FaWifi /> Free WiFi</span>
                  </div>
                </div>
                
                <p className="description">{room.description}</p>
                
                <div className="room-features">
                  <div className="feature">
                    <FaRulerCombined className="feature-icon bounce" />
                    <span>{room.size}</span>
                  </div>
                  <div className="feature">
                    <FaUser className="feature-icon bounce" />
                    <span>{room.guests}</span>
                  </div>
                  <div className="feature">
                    <FaBed className="feature-icon bounce" />
                    <span>{room.beds}</span>
                  </div>
                </div>
                
                <div className="amenities-list">
                  {room.features.map((feat, i) => (
                    <span key={i} className="amenity fade-in" style={{animationDelay: `${0.1 * i}s`}}>
                      <FaCheck /> {feat}
                    </span>
                  ))}
                </div>
                
                <div className="button-container">
                  <button className="btn book-button btn-pulse">Book Now</button>
                  <button className="btn btn-outline details-button hover-scale">View Details</button>
                  <button className="icon-btn favorite-btn">
                    <FaHeart className="heart-beat" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
        
        <div className="view-all fade-in-up">
          <button className="btn btn-outline view-all-btn">
            View All Rooms <FaArrowRight className="arrow-icon move-right" />
          </button>
        </div>
      </div>
    </section>
  );
};

// Amenities Component
const Amenities = () => {
  const amenities = [
    { icon: <FaSwimmingPool />, name: 'Infinity Pool', description: 'Rooftop pool with panoramic city views' },
    { icon: <FaSpa />, name: 'Luxury Spa', description: 'Traditional hammam and wellness treatments' },
    { icon: <FaDumbbell />, name: 'Fitness Center', description: '24/7 gym with personal trainers' },
    { icon: <FaParking />, name: 'Valet Parking', description: 'Complimentary valet parking service' },
    { icon: <FaWifi />, name: 'High-Speed WiFi', description: 'Free high-speed internet throughout' },
    { icon: <FaGlassCheers />, name: 'Executive Lounge', description: 'Exclusive lounge for premium guests' },
    { icon: <FaConciergeBell />, name: '24/7 Concierge', description: 'Personalized assistance anytime' },
    { icon: <FaShuttleVan />, name: 'Airport Transfer', description: 'Complimentary airport shuttle' },
  ];

  const diningOptions = [
    { 
      name: 'Al-Noor Restaurant', 
      type: 'Fine Dining', 
      cuisine: 'International & Arabian', 
      image: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?ixlib=rb-4.0.3&auto=format&fit=crop&w=1470&q=80',
      rating: 4.9
    },
    { 
      name: 'Sahn Eddar Lounge', 
      type: 'Traditional Lounge', 
      cuisine: 'Arabic coffee & dates', 
      image: 'https://images.unsplash.com/photo-1559925393-8be0ec4767c8?ixlib=rb-4.0.3&auto=format&fit=crop&w=1471&q=80',
      rating: 4.8
    },
    { 
      name: 'Poolside Grill', 
      type: 'Casual Dining', 
      cuisine: 'Grilled specialties', 
      image: 'https://images.unsplash.com/photo-1578474846511-04ba529f0b88?ixlib=rb-4.0.3&auto=format&fit=crop&w=1374&q=80',
      rating: 4.7
    },
  ];

  const [hoveredCard, setHoveredCard] = useState(null);

  return (
    <section id="amenities" className="amenities-section">
      <div className="container">
        <div className="section-title">
          <h2 className="title-shimmer">Hotel Amenities</h2>
          <p className="section-subtitle arabic-font">مرافق فندقية مصممة لتجربة إقامة استثنائية</p>
        </div>
        
        <div className="amenities-grid">
          {amenities.map((item, index) => (
            <div 
              key={index} 
              className="amenity-card hover-3d"
              onMouseEnter={() => setHoveredCard(index)}
              onMouseLeave={() => setHoveredCard(null)}
              style={{animationDelay: `${0.05 * index}s`}}
            >
              <div className={`icon-container ${hoveredCard === index ? 'spin' : ''}`}>
                {item.icon}
              </div>
              <h4>{item.name}</h4>
              <p>{item.description}</p>
              <div className="amenity-overlay"></div>
            </div>
          ))}
        </div>
        
        <div className="dining-section">
          <h2 className="dining-title">Dining Experiences</h2>
          <p className="dining-subtitle">Savor authentic Arabian flavors and international cuisine</p>
          
          <div className="dining-grid">
            {diningOptions.map((restaurant, index) => (
              <div key={index} className="dining-card">
                <div className="dining-image-container">
                  <img src={restaurant.image} alt={restaurant.name} className="zoom-on-hover" />
                  <div className="restaurant-rating">
                    <FaStar className="star-icon" /> {restaurant.rating}
                  </div>
                  <div className="image-overlay"></div>
                </div>
                <div className="dining-content">
                  <h4>{restaurant.name}</h4>
                  <p className="restaurant-type">{restaurant.type}</p>
                  <p className="restaurant-cuisine">{restaurant.cuisine}</p>
                  <button className="btn btn-outline view-menu-btn hover-glow">View Menu</button>
                </div>
              </div>
            ))}
          </div>
        </div>
        
        <div className="spa-section">
          <div className="spa-content">
            <div className="spa-text">
              <h2 className="title-gradient">Traditional Arabian Spa</h2>
              <p className="fade-in-up">
                Experience the ultimate relaxation at our luxury spa featuring traditional 
                hammam rituals, aromatic oil massages, and holistic wellness treatments 
                inspired by ancient Arabian healing traditions.
              </p>
              <ul className="spa-list">
                {['Traditional Hammam Experience', 'Aromatic Oil Massages', 'Gold & Diamond Facial Treatments', 'Private Couples Suite'].map((item, i) => (
                  <li key={i} className="fade-in-left" style={{animationDelay: `${0.1 * i}s`}}>
                    <FaCheck className="check-icon" /> {item}
                  </li>
                ))}
              </ul>
              <button className="btn spa-button btn-shimmer">
                Book Spa Treatment <FaSpa className="spa-icon" />
              </button>
            </div>
            <div className="spa-image-container">
              <img 
                src="https://images.unsplash.com/photo-1544161515-4ab6ce6db874?ixlib=rb-4.0.3&auto=format&fit=crop&w=1470&q=80" 
                alt="Spa" 
                className="float-animation-slow"
              />
              <div className="spa-badge">
                <FaSun className="desert-icon" /> Desert Inspired
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

// Gallery Component
const Gallery = () => {
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [activeCategory, setActiveCategory] = useState('All');
  const [hoveredImage, setHoveredImage] = useState(null);

  const galleryImages = [
    {
      id: 1,
      url: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?ixlib=rb-4.0.3&auto=format&fit=crop&w=1470&q=80',
      category: 'Lobby',
      title: 'Grand Lobby Entrance'
    },
    {
      id: 2,
      url: 'https://images.unsplash.com/photo-1512918728675-ed5a9ecdebfd?ixlib=rb-4.0.3&auto=format&fit=crop&w=1470&q=80',
      category: 'Room',
      title: 'Deluxe Arabian Room'
    },
    {
      id: 3,
      url: 'https://images.unsplash.com/photo-1544551763-46a013bb70d5?ixlib=rb-4.0.3&auto=format&fit=crop&w=1470&q=80',
      category: 'Pool',
      title: 'Infinity Rooftop Pool'
    },
    {
      id: 4,
      url: 'https://images.unsplash.com/photo-1566665797739-1674de7a421a?ixlib=rb-4.0.3&auto=format&fit=crop&w=1374&q=80',
      category: 'Suite',
      title: 'Executive Suite'
    },
    {
      id: 5,
      url: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?ixlib=rb-4.0.3&auto=format&fit=crop&w=1470&q=80',
      category: 'Restaurant',
      title: 'Al-Noor Fine Dining'
    },
    {
      id: 6,
      url: 'https://images.unsplash.com/photo-1544161515-4ab6ce6db874?ixlib=rb-4.0.3&auto=format&fit=crop&w=1470&q=80',
      category: 'Spa',
      title: 'Luxury Spa & Hammam'
    },
    {
      id: 7,
      url: 'https://images.unsplash.com/photo-1551632436-cbf8dd35adfa?ixlib=rb-4.0.3&auto=format&fit=crop&w=1471&q=80',
      category: 'Event',
      title: 'Grand Ballroom'
    },
    {
      id: 8,
      url: 'https://images.unsplash.com/photo-1564501049418-3c27787d01e8?ixlib=rb-4.0.3&auto=format&fit=crop&w=1470&q=80',
      category: 'View',
      title: 'Panoramic City View'
    }
  ];

  const categories = ['All', 'Lobby', 'Room', 'Suite', 'Pool', 'Restaurant', 'Spa', 'Event', 'View'];

  const filteredImages = activeCategory === 'All' 
    ? galleryImages 
    : galleryImages.filter(img => img.category === activeCategory);

  const openLightbox = (index) => {
    setCurrentImageIndex(index);
    setLightboxOpen(true);
    document.body.style.overflow = 'hidden';
  };

  const closeLightbox = () => {
    setLightboxOpen(false);
    document.body.style.overflow = 'auto';
  };

  const goToPrevImage = () => {
    setCurrentImageIndex(prev => 
      prev === 0 ? filteredImages.length - 1 : prev - 1
    );
  };

  const goToNextImage = () => {
    setCurrentImageIndex(prev => 
      prev === filteredImages.length - 1 ? 0 : prev + 1
    );
  };

  return (
    <section id="gallery" className="gallery-section">
      <div className="container">
        <div className="section-title">
          <h2 className="title-sparkle">Gallery</h2>
          <p className="section-subtitle arabic-font">اكتشف جمال وتفاصيل فندقنا الفاخر</p>
          <div className="title-decoration">
            <FaCamera className="camera-icon shake" />
          </div>
        </div>

        <div className="category-filter">
          {categories.map((category, index) => (
            <button
              key={category}
              className={`category-button ${activeCategory === category ? 'active' : ''} pop-in`}
              onClick={() => setActiveCategory(category)}
              style={{animationDelay: `${0.05 * index}s`}}
            >
              {category}
            </button>
          ))}
        </div>

        <div className="gallery-grid">
          {filteredImages.map((image, index) => (
            <div 
              key={image.id} 
              className="gallery-item"
              onMouseEnter={() => setHoveredImage(image.id)}
              onMouseLeave={() => setHoveredImage(null)}
              onClick={() => openLightbox(index)}
              style={{animationDelay: `${0.1 * index}s`}}
            >
              <div className="image-container">
                <img 
                  src={image.url} 
                  alt={image.title} 
                  className={`zoom-on-hover ${hoveredImage === image.id ? 'zoomed' : ''}`}
                />
                <div className={`overlay ${hoveredImage === image.id ? 'visible' : ''}`}>
                  <div className="overlay-content">
                    <h4>{image.title}</h4>
                    <p>{image.category}</p>
                    <div className="overlay-icons">
                      <FaHeart className="heart-icon" />
                      <FaShare className="share-icon" />
                      <FaBookmark className="bookmark-icon" />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
        
        <div className="gallery-cta fade-in-up">
          <p>Want to see more? Visit our virtual tour</p>
          <button className="btn btn-outline btn-360">
            360° Virtual Tour <FaArrowRight className="arrow-spin" />
          </button>
        </div>
      </div>

      {lightboxOpen && (
        <div className="lightbox fade-in">
          <button className="close-button rotate-on-close" onClick={closeLightbox}>
            <FaTimes />
          </button>
          <button className="nav-button left slide-in-left" onClick={goToPrevImage}>
            <FaArrowLeft />
          </button>
          <button className="nav-button right slide-in-right" onClick={goToNextImage}>
            <FaArrowRight />
          </button>
          
          <div className="lightbox-content">
            <img 
              src={filteredImages[currentImageIndex].url} 
              alt={filteredImages[currentImageIndex].title} 
              className="lightbox-zoom"
            />
            <div className="lightbox-caption">
              <h3>{filteredImages[currentImageIndex].title}</h3>
              <p>{filteredImages[currentImageIndex].category}</p>
            </div>
          </div>
          
          <div className="thumbnails">
            {filteredImages.map((img, index) => (
              <img
                key={img.id}
                src={img.url}
                alt={img.title}
                className={`thumbnail ${index === currentImageIndex ? 'active' : ''} bounce-in`}
                onClick={() => setCurrentImageIndex(index)}
                style={{animationDelay: `${0.05 * index}s`}}
              />
            ))}
          </div>
        </div>
      )}
    </section>
  );
};

// Testimonials Component
const Testimonials = () => {
  const testimonials = [
    {
      id: 1,
      name: 'Ahmed Al-Rashid',
      country: 'Saudi Arabia',
      text: 'The most authentic Arabian hospitality experience I\'ve ever had. The attention to detail is impeccable!',
      rating: 5,
      image: 'https://randomuser.me/api/portraits/men/32.jpg'
    },
    {
      id: 2,
      name: 'Sarah Williams',
      country: 'United Kingdom',
      text: 'Absolutely breathtaking! The spa treatments were out of this world. Will definitely return.',
      rating: 5,
      image: 'https://randomuser.me/api/portraits/women/44.jpg'
    },
    {
      id: 3,
      name: 'Mohammed Khan',
      country: 'UAE',
      text: 'Perfect blend of modern luxury and traditional Arabian charm. The dining experience was exceptional.',
      rating: 4,
      image: 'https://randomuser.me/api/portraits/men/67.jpg'
    }
  ];

  const [activeTestimonial, setActiveTestimonial] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveTestimonial((prev) => (prev + 1) % testimonials.length);
    }, 5000);
    return () => clearInterval(interval);
  }, [testimonials.length]);

  return (
    <section className="testimonials-section">
      <div className="container">
        <div className="section-title">
          <h2>Guest Experiences</h2>
          <p className="section-subtitle">What our valued guests say about us</p>
        </div>
        
        <div className="testimonials-container">
          {testimonials.map((testimonial, index) => (
            <div 
              key={testimonial.id}
              className={`testimonial-card ${index === activeTestimonial ? 'active' : ''}`}
              onClick={() => setActiveTestimonial(index)}
            >
              <div className="testimonial-content">
                <div className="quote-icon">"</div>
                <p className="testimonial-text">{testimonial.text}</p>
                <div className="rating-stars">
                  {[...Array(5)].map((_, i) => (
                    <FaStar 
                      key={i} 
                      className={`star ${i < testimonial.rating ? 'filled' : ''} twinkle`}
                      style={{animationDelay: `${0.1 * i}s`}}
                    />
                  ))}
                </div>
                <div className="guest-info">
                  <img src={testimonial.image} alt={testimonial.name} className="guest-image" />
                  <div>
                    <h4>{testimonial.name}</h4>
                    <p>{testimonial.country}</p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
        
        <div className="testimonial-dots">
          {testimonials.map((_, index) => (
            <button
              key={index}
              className={`dot ${index === activeTestimonial ? 'active' : ''}`}
              onClick={() => setActiveTestimonial(index)}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

// Events Component
const Events = () => {
  const events = [
    {
      id: 1,
      title: 'Arabian Nights Gala',
      date: '15 March 2024',
      description: 'Experience an evening of traditional music, dance, and cuisine under the stars',
      image: 'https://images.unsplash.com/photo-1511795409834-ef04bbd61622?ixlib=rb-4.0.3&auto=format&fit=crop&w=1469&q=80'
    },
    {
      id: 2,
      title: 'Desert Safari Experience',
      date: '22 March 2024',
      description: 'Exclusive desert adventure with camel rides and Bedouin dinner',
      image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?ixlib=rb-4.0.3&auto=format&fit=crop&w=1470&q=80'
    },
    {
      id: 3,
      title: 'Wellness Retreat',
      date: '29 March 2024',
      description: 'Weekend of yoga, meditation, and spa treatments',
      image: 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?ixlib=rb-4.0.3&auto=format&fit=crop&w=1520&q=80'
    }
  ];

  return (
    <section id="events" className="events-section">
      <div className="container">
        <div className="section-title">
          <h2>Upcoming Events</h2>
          <p className="section-subtitle">Exclusive experiences for our guests</p>
        </div>
        
        <div className="events-grid">
          {events.map((event, index) => (
            <div key={event.id} className="event-card hover-lift">
              <div className="event-image">
                <img src={event.image} alt={event.title} />
                <div className="event-date">
                  <span>{event.date}</span>
                </div>
              </div>
              <div className="event-content">
                <h3>{event.title}</h3>
                <p>{event.description}</p>
                <button className="btn btn-outline event-btn">Learn More</button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

// BookingForm Component
const BookingForm = () => {
  const [checkInDate, setCheckInDate] = useState(new Date());
  const [checkOutDate, setCheckOutDate] = useState(new Date(new Date().setDate(new Date().getDate() + 3)));
  const [adults, setAdults] = useState(2);
  const [children, setChildren] = useState(0);
  const [rooms, setRooms] = useState(1);
  const [roomType, setRoomType] = useState('deluxe');
  const [promoCode, setPromoCode] = useState('');
  const [showPromo, setShowPromo] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const roomTypes = [
    { id: 'deluxe', name: 'Deluxe Room', price: 850 },
    { id: 'executive', name: 'Executive Suite', price: 1250 },
    { id: 'royal', name: 'Royal Suite', price: 2500 },
    { id: 'presidential', name: 'Presidential Palace', price: 5000 },
  ];

  const calculateNights = () => {
    const diffTime = Math.abs(checkOutDate - checkInDate);
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays;
  };

  const calculateTotal = () => {
    const selectedRoom = roomTypes.find(room => room.id === roomType);
    const nights = calculateNights();
    let total = selectedRoom.price * nights * rooms;
    
    if (promoCode === 'ARABIAN10') {
      total = total * 0.9;
    }
    
    return total.toFixed(2);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate API call
    setTimeout(() => {
      alert(`Booking request submitted! Total: SAR ${calculateTotal()}`);
      setIsSubmitting(false);
    }, 1500);
  };

  return (
    <section id="booking" className="booking-section">
      <div className="container">
        <div className="section-title">
          <h2 className="title-bounce">Book Your Stay</h2>
          <p className="section-subtitle arabic-font">احجز إقامتك في فندق السلطان الفاخر</p>
        </div>
        
        <div className="booking-card slide-in-up">
          <div className="booking-header">
            <h3>Find Your Perfect Stay</h3>
            <p>Best rates guaranteed when you book directly with us</p>
            <div className="guarantee-badge">
              <FaCheck /> Best Price Guarantee
            </div>
          </div>
          
          <form onSubmit={handleSubmit} className="booking-form">
            <div className="form-grid">
              {[
                {
                  label: 'Check-in Date',
                  icon: <FaCalendarAlt />,
                  element: (
                    <DatePicker
                      selected={checkInDate}
                      onChange={date => setCheckInDate(date)}
                      minDate={new Date()}
                      dateFormat="dd/MM/yyyy"
                      className="date-input"
                    />
                  )
                },
                {
                  label: 'Check-out Date',
                  icon: <FaCalendarAlt />,
                  element: (
                    <DatePicker
                      selected={checkOutDate}
                      onChange={date => setCheckOutDate(date)}
                      minDate={checkInDate}
                      dateFormat="dd/MM/yyyy"
                      className="date-input"
                    />
                  )
                },
                {
                  label: 'Adults',
                  icon: <FaUser />,
                  element: (
                    <div className="counter">
                      <button type="button" className="counter-button" onClick={() => setAdults(prev => Math.max(1, prev - 1))}>-</button>
                      <span className="counter-value">{adults}</span>
                      <button type="button" className="counter-button" onClick={() => setAdults(prev => prev + 1)}>+</button>
                    </div>
                  )
                },
                {
                  label: 'Children (0-12)',
                  element: (
                    <div className="counter">
                      <button type="button" className="counter-button" onClick={() => setChildren(prev => Math.max(0, prev - 1))}>-</button>
                      <span className="counter-value">{children}</span>
                      <button type="button" className="counter-button" onClick={() => setChildren(prev => prev + 1)}>+</button>
                    </div>
                  )
                },
                {
                  label: 'Rooms',
                  icon: <FaBed />,
                  element: (
                    <div className="counter">
                      <button type="button" className="counter-button" onClick={() => setRooms(prev => Math.max(1, prev - 1))}>-</button>
                      <span className="counter-value">{rooms}</span>
                      <button type="button" className="counter-button" onClick={() => setRooms(prev => prev + 1)}>+</button>
                    </div>
                  )
                },
                {
                  label: 'Room Type',
                  element: (
                    <div className="select-wrapper">
                      <select value={roomType} onChange={(e) => setRoomType(e.target.value)} className="select">
                        {roomTypes.map(room => (
                          <option key={room.id} value={room.id}>
                            {room.name} - SAR {room.price}/night
                          </option>
                        ))}
                      </select>
                      <FaChevronDown className="select-arrow" />
                    </div>
                  )
                }
              ].map((field, index) => (
                <div key={index} className="form-group fade-in-up" style={{animationDelay: `${0.1 * index}s`}}>
                  <label>
                    {field.icon && <span className="label-icon">{field.icon}</span>}
                    {field.label}
                  </label>
                  {field.element}
                </div>
              ))}
            </div>
            
            <div className="promo-section">
              <button type="button" className="promo-toggle" onClick={() => setShowPromo(!showPromo)}>
                {showPromo ? 'Hide Promo Code' : 'Add Promo Code'}
              </button>
              
              {showPromo && (
                <div className="promo-input-group slide-down">
                  <input
                    type="text"
                    placeholder="Enter promo code"
                    value={promoCode}
                    onChange={(e) => setPromoCode(e.target.value)}
                    className="promo-input"
                  />
                  <button type="button" className="apply-button">Apply</button>
                </div>
              )}
            </div>
            
            <div className="summary pulse-gentle">
              <div className="summary-row">
                <span>{roomTypes.find(r => r.id === roomType).name} x {rooms} room(s)</span>
                <span>SAR {roomTypes.find(r => r.id === roomType).price * rooms} / night</span>
              </div>
              <div className="summary-row">
                <span>{calculateNights()} night(s)</span>
                <span>SAR {roomTypes.find(r => r.id === roomType).price * rooms * calculateNights()}</span>
              </div>
              {promoCode === 'ARABIAN10' && (
                <div className="summary-row discount">
                  <span>Promo Code (ARABIAN10) -10%</span>
                  <span>- SAR {(roomTypes.find(r => r.id === roomType).price * rooms * calculateNights() * 0.1).toFixed(2)}</span>
                </div>
              )}
              <div className="summary-total">
                <span>Total</span>
                <span className="total-amount">SAR {calculateTotal()}</span>
              </div>
            </div>
            
            <div className="submit-container">
              <button type="submit" className={`btn submit-button ${isSubmitting ? 'submitting' : ''}`} disabled={isSubmitting}>
                {isSubmitting ? 'Processing...' : 'Book Now'}
              </button>
              <p className="booking-note">
                By proceeding, you agree to our Terms & Conditions. Free cancellation up to 48 hours before check-in.
              </p>
            </div>
          </form>
        </div>
        
        <div className="info-cards">
          {[
            { title: 'Best Price Guarantee', text: 'Find a lower rate elsewhere and we\'ll match it plus give you an additional 10% off.' },
            { title: 'Flexible Cancellation', text: 'Free cancellation up to 48 hours before your check-in date.' },
            { title: 'No Booking Fees', text: 'No hidden charges or booking fees when you book directly with us.' }
          ].map((info, index) => (
            <div key={index} className="info-card hover-float" style={{animationDelay: `${0.2 * index}s`}}>
              <h4>{info.title}</h4>
              <p>{info.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

// Footer Component - FIXED VERSION
const Footer = () => {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (email) {
      setSubscribed(true);
      setTimeout(() => {
        setSubscribed(false);
        setEmail('');
      }, 3000);
    }
  };

  const contactItems = [
    { icon: FaMapMarkerAlt, text: 'King Fahd Road, Al Olaya, Riyadh 12221, Saudi Arabia' },
    { icon: FaPhoneAlt, text: '+966 12 345 6789' },
    { icon: FaEnvelope, text: 'info@alsultanhotel.com' }
  ];

  const socialLinks = [
    { icon: FaFacebookF, color: '#1877F2' },
    { icon: FaTwitter, color: '#1DA1F2' },
    { icon: FaInstagram, color: '#E4405F' },
    { icon: FaYoutube, color: '#FF0000' },
    { icon: FaTripadvisor, color: '#00AF87' }
  ];

  const quickLinks = ['Home', 'Rooms & Suites', 'Amenities', 'Gallery', 'Dining', 'Events', 'Booking'];
  const legalLinks = ['Privacy Policy', 'Terms & Conditions', 'Accessibility', 'Sitemap'];

  return (
    <footer id="contact" className="footer">
      <div className="container">
        <div className="footer-main">
          <div className="footer-section">
            <h3 className="footer-title">
              <span className="arabic-logo">فندق السلطان الفاخر</span>
              <span className="english-logo">Al-Sultan Luxury Hotel</span>
            </h3>
            <p className="about-text">
              Experience the pinnacle of Arabian hospitality at Al-Sultan Luxury Hotel, 
              where traditional elegance meets modern luxury in the heart of Riyadh.
            </p>
            <div className="social-links">
              {socialLinks.map((social, index) => {
                const Icon = social.icon;
                return (
                  <a 
                    key={index} 
                    href="#" 
                    className="social-link hover-bounce"
                    style={{backgroundColor: social.color}}
                  >
                    <Icon />
                  </a>
                );
              })}
            </div>
          </div>
          
          <div className="footer-section">
            <h4 className="footer-heading">Quick Links</h4>
            <ul className="footer-list">
              {quickLinks.map((link, index) => (
                <li key={index}>
                  <a 
                    href={`#${link.toLowerCase().replace(' & ', '').replace(' ', '')}`} 
                    className="footer-link slide-in-right" 
                    style={{animationDelay: `${0.05 * index}s`}}
                  >
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          
          <div className="footer-section">
            <h4 className="footer-heading">Contact Us</h4>
            <ul className="contact-list">
              {contactItems.map((contact, index) => {
                const Icon = contact.icon;
                return (
                  <li key={index} className="contact-item fade-in-up" style={{animationDelay: `${0.1 * index}s`}}>
                    <Icon className="contact-icon" />
                    <span>{contact.text}</span>
                  </li>
                );
              })}
            </ul>
            
            <h4 className="footer-heading">Newsletter</h4>
            <p className="newsletter-text">Subscribe for exclusive offers and updates</p>
            <form onSubmit={handleSubscribe} className="newsletter-form">
              <input
                type="email"
                placeholder="Your email address"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="newsletter-input"
                required
              />
              <button type="submit" className={`newsletter-button ${subscribed ? 'subscribed' : ''}`}>
                {subscribed ? 'Subscribed!' : 'Subscribe'}
              </button>
            </form>
          </div>
        </div>
        
        <div className="footer-bottom">
          <p className="copyright">
            © {new Date().getFullYear()} Al-Sultan Luxury Hotel. All Rights Reserved. 
            <span className="arabic-copyright"> جميع الحقوق محفوظة لفندق السلطان الفاخر</span>
          </p>
          <div className="legal-links">
            {legalLinks.map((link, index) => (
              <a key={index} href="#" className="legal-link fade-in" style={{animationDelay: `${0.1 * index}s`}}>
                {link}
              </a>
            ))}
          </div>
        </div>
      </div>
      
      <div className="back-to-top">
        <button 
          className="back-to-top-btn" 
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        >
          ↑
        </button>
      </div>
    </footer>
  );
};

export default App;