import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const HomePage = () => {
  const navigate = useNavigate();
  const [currentSlide, setCurrentSlide] = useState(0);

  const carouselImages = [
    "https://images.unsplash.com/photo-1523050854058-8df90110c9f1?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80",
    "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80",
    "https://images.unsplash.com/photo-1551434678-e076c223a692?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80"
  ];

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % carouselImages.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + carouselImages.length) % carouselImages.length);
  };

  // Auto slide every 5 seconds
  React.useEffect(() => {
    const timer = setInterval(nextSlide, 5000);
    return () => clearInterval(timer);
  }, []);

  const styles = {
    container: {
      minHeight: '100vh',
      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      fontFamily: 'Arial, sans-serif'
    },
    navbar: {
      background: 'rgba(255, 255, 255, 0.95)',
      backdropFilter: 'blur(10px)',
      padding: '1rem 2rem',
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      boxShadow: '0 2px 20px rgba(0,0,0,0.1)',
      position: 'sticky',
      top: 0,
      zIndex: 1000
    },
    navBrand: {
      fontSize: '1.5rem',
      fontWeight: 'bold',
      color: '#333'
    },
    navLinks: {
      display: 'flex',
      gap: '2rem',
      alignItems: 'center'
    },
    navLink: {
      color: '#333',
      textDecoration: 'none',
      fontWeight: '500',
      padding: '0.5rem 1rem',
      borderRadius: '5px',
      transition: 'all 0.3s ease',
      cursor: 'pointer'
    },
    loginButton: {
      background: 'linear-gradient(135deg, #667eea, #764ba2)',
      color: 'white',
      border: 'none',
      padding: '0.6rem 1.5rem',
      borderRadius: '25px',
      cursor: 'pointer',
      fontWeight: '500',
      transition: 'transform 0.2s ease'
    },
    hero: {
      padding: '4rem 2rem',
      textAlign: 'center',
      color: 'white'
    },
    heroTitle: {
      fontSize: '3.5rem',
      fontWeight: 'bold',
      marginBottom: '1rem',
      textShadow: '2px 2px 4px rgba(0,0,0,0.3)'
    },
    heroSubtitle: {
      fontSize: '1.3rem',
      marginBottom: '2rem',
      opacity: 0.9
    },
    ctaButton: {
      background: 'white',
      color: '#667eea',
      border: 'none',
      padding: '1rem 2rem',
      borderRadius: '30px',
      fontSize: '1.1rem',
      fontWeight: 'bold',
      cursor: 'pointer',
      transition: 'transform 0.3s ease',
      boxShadow: '0 4px 15px rgba(0,0,0,0.2)'
    },
    carousel: {
      position: 'relative',
      maxWidth: '1000px',
      margin: '2rem auto',
      borderRadius: '15px',
      overflow: 'hidden',
      boxShadow: '0 10px 30px rgba(0,0,0,0.3)'
    },
    carouselImage: {
      width: '100%',
      height: '400px',
      objectFit: 'cover',
      transition: 'transform 0.5s ease'
    },
    carouselButton: {
      position: 'absolute',
      top: '50%',
      transform: 'translateY(-50%)',
      background: 'rgba(255,255,255,0.8)',
      border: 'none',
      borderRadius: '50%',
      width: '50px',
      height: '50px',
      cursor: 'pointer',
      fontSize: '1.2rem',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center'
    },
    prevButton: {
      left: '20px'
    },
    nextButton: {
      right: '20px'
    },
    indicators: {
      display: 'flex',
      justifyContent: 'center',
      gap: '10px',
      marginTop: '1rem'
    },
    indicator: {
      width: '12px',
      height: '12px',
      borderRadius: '50%',
      background: 'rgba(255,255,255,0.5)',
      cursor: 'pointer',
      transition: 'all 0.3s ease'
    },
    activeIndicator: {
      background: 'white',
      transform: 'scale(1.2)'
    },
    features: {
      padding: '4rem 2rem',
      background: 'rgba(255,255,255,0.1)',
      backdropFilter: 'blur(10px)'
    },
    featuresGrid: {
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
      gap: '2rem',
      maxWidth: '1200px',
      margin: '0 auto'
    },
    featureCard: {
      background: 'rgba(255,255,255,0.95)',
      padding: '2rem',
      borderRadius: '15px',
      textAlign: 'center',
      boxShadow: '0 5px 20px rgba(0,0,0,0.1)',
      transition: 'transform 0.3s ease'
    },
    featureIcon: {
      fontSize: '3rem',
      marginBottom: '1rem'
    },
    footer: {
      background: 'rgba(0,0,0,0.8)',
      color: 'white',
      padding: '3rem 2rem',
      textAlign: 'center'
    },
    footerContent: {
      maxWidth: '1200px',
      margin: '0 auto',
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
      gap: '2rem',
      textAlign: 'left'
    },
    footerSection: {
      marginBottom: '1.5rem'
    },
    footerHeading: {
      fontSize: '1.2rem',
      fontWeight: 'bold',
      marginBottom: '1rem',
      color: '#667eea'
    },
    footerLinks: {
      listStyle: 'none',
      padding: 0
    },
    footerLink: {
      color: '#ccc',
      textDecoration: 'none',
      marginBottom: '0.5rem',
      display: 'block',
      transition: 'color 0.3s ease'
    },
    copyright: {
      marginTop: '2rem',
      paddingTop: '2rem',
      borderTop: '1px solid rgba(255,255,255,0.1)',
      color: '#999'
    }
  };

  return (
    <div style={styles.container}>
      {/* Navigation Bar */}
      <nav style={styles.navbar}>
        <div style={styles.navBrand}>🎯 College Placement Tracker</div>
        <div style={styles.navLinks}>
          <span 
            style={styles.navLink}
            onMouseOver={(e) => e.target.style.background = 'rgba(102, 126, 234, 0.1)'}
            onMouseOut={(e) => e.target.style.background = 'transparent'}
          >
            Home
          </span>
          <span 
            style={styles.navLink}
            onMouseOver={(e) => e.target.style.background = 'rgba(102, 126, 234, 0.1)'}
            onMouseOut={(e) => e.target.style.background = 'transparent'}
          >
            Features
          </span>
          <span 
            style={styles.navLink}
            onMouseOver={(e) => e.target.style.background = 'rgba(102, 126, 234, 0.1)'}
            onMouseOut={(e) => e.target.style.background = 'transparent'}
          >
            About
          </span>
          <button 
            style={styles.loginButton}
            onMouseOver={(e) => e.target.style.transform = 'translateY(-2px)'}
            onMouseOut={(e) => e.target.style.transform = 'translateY(0)'}
            onClick={() => navigate('/login')}
          >
            Login / Register
          </button>
        </div>
      </nav>

      {/* Hero Section */}
      <section style={styles.hero}>
        <h1 style={styles.heroTitle}>Boost Your Placement Readiness</h1>
        <p style={styles.heroSubtitle}>
          AI-powered platform to track, analyze, and improve your placement preparation
        </p>
        <button 
          style={styles.ctaButton}
          onMouseOver={(e) => e.target.style.transform = 'translateY(-3px)'}
          onMouseOut={(e) => e.target.style.transform = 'translateY(0)'}
          onClick={() => navigate('/login')}
        >
          Get Started Today
        </button>
      </section>

      {/* Image Carousel */}
      <div style={styles.carousel}>
        <img 
          src={carouselImages[currentSlide]} 
          alt={`Slide ${currentSlide + 1}`}
          style={styles.carouselImage}
        />
        <button 
          style={{...styles.carouselButton, ...styles.prevButton}}
          onClick={prevSlide}
        >
          ‹
        </button>
        <button 
          style={{...styles.carouselButton, ...styles.nextButton}}
          onClick={nextSlide}
        >
          ›
        </button>
        
        <div style={styles.indicators}>
          {carouselImages.map((_, index) => (
            <div
              key={index}
              style={{
                ...styles.indicator,
                ...(index === currentSlide ? styles.activeIndicator : {})
              }}
              onClick={() => setCurrentSlide(index)}
            />
          ))}
        </div>
      </div>

      {/* Features Section */}
      <section style={styles.features}>
        <div style={styles.featuresGrid}>
          <div style={styles.featureCard}>
            <div style={styles.featureIcon}>📊</div>
            <h3>AI Resume Analysis</h3>
            <p>Get instant feedback on your resume with AI-powered scoring and improvement suggestions</p>
          </div>
          <div style={styles.featureCard}>
            <div style={styles.featureIcon}>🎤</div>
            <h3>Mock Interviews</h3>
            <p>Practice with realistic interview questions and receive AI feedback on your answers</p>
          </div>
          <div style={styles.featureCard}>
            <div style={styles.featureIcon}>📈</div>
            <h3>Progress Tracking</h3>
            <p>Monitor your placement readiness with detailed analytics and personalized insights</p>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer style={styles.footer}>
        <div style={styles.footerContent}>
          <div style={styles.footerSection}>
            <h4 style={styles.footerHeading}>College Placement Tracker</h4>
            <p>Empowering students to achieve their career goals through AI-driven placement preparation.</p>
          </div>
          
          <div style={styles.footerSection}>
            <h4 style={styles.footerHeading}>Quick Links</h4>
            <ul style={styles.footerLinks}>
              <li><a href="#" style={styles.footerLink}>Home</a></li>
              <li><a href="#" style={styles.footerLink}>Features</a></li>
              <li><a href="#" style={styles.footerLink}>About Us</a></li>
              <li><a href="#" style={styles.footerLink}>Contact</a></li>
            </ul>
          </div>
          
          <div style={styles.footerSection}>
            <h4 style={styles.footerHeading}>Features</h4>
            <ul style={styles.footerLinks}>
              <li><a href="#" style={styles.footerLink}>Resume Analysis</a></li>
              <li><a href="#" style={styles.footerLink}>Mock Interviews</a></li>
              <li><a href="#" style={styles.footerLink}>Progress Tracking</a></li>
              <li><a href="#" style={styles.footerLink}>Skill Assessment</a></li>
            </ul>
          </div>
          
          <div style={styles.footerSection}>
            <h4 style={styles.footerHeading}>Contact Info</h4>
            <ul style={styles.footerLinks}>
              <li style={styles.footerLink}>📧 contact@placementtracker.com</li>
              <li style={styles.footerLink}>📞 +1 (555) 123-4567</li>
              <li style={styles.footerLink}>🏢 123 College Campus, Education City</li>
            </ul>
          </div>
        </div>
        
        <div style={styles.copyright}>
          <p>&copy; 2024 College Placement Tracker. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
};

export default HomePage;