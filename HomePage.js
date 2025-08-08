import React, { useState } from 'react';
import { Link } from 'react-router-dom'; // Import Link
import './App.css';

function HomePage() {
  const [dropdowns, setDropdowns] = useState({});

  const toggleDropdown = (id) => {
    setDropdowns((prevDropdowns) => ({
      ...prevDropdowns,
      [id]: !prevDropdowns[id]
    }));
  };

  return (
    <div>
      <header>
        <div className="container">
          <h1>LanguageLeap</h1>
          <div className="navbar">
            <a href="#home" className="options_nav">Features</a>
            <a href="#about" className="options_nav">Success Stories</a>
            <a href="#services" className="options_nav">FAQ</a>
            <Link to="/login" className="options_nav">Login</Link>
            <Link to="/signup" className="options_nav">Sign Up</Link>
          </div>
        </div>
        <hr />
      </header>

      <div className="slide1">
        <div className="slide1_text">
          <div id="slide1_text1">
            <p>Master a new language in just 3 months with our immersive learning program!</p>
          </div>
          <div id="slide1_text2">
            <p>Unlock a world of opportunities with LanguageLeap! Start your journey to fluency today and connect with millions of speakers worldwide.</p>
          </div>
        </div>
        <div>
          <img src="./Frame-2196-1_edit.png" className="fir_image" alt="globe" />
        </div>
      </div>

      <div className="lang_choose">
        <Link to="/age"><img src="./Group-3480.webp" alt="french flag" style={{ height: "125px" }} /></Link>
        <Link to="/age"><img src="./Group-3629.webp" alt="french flag" style={{ height: "125px" }} /></Link>
        <div id="get_started">
          <p style={{ padding: 0, textAlign: 'center', fontSize: '25px', fontWeight: 'bold' }}>Get Started with a Language!</p>
        </div>
      </div>

      <div id="home">
        <p align="center" style={{ fontWeight: 'bold', fontSize: '40px', margin: '0', marginTop: '5%' }}>LanguageLeap Features</p>
        <p align="center" style={{ padding: 0, margin: 0 }}>Welcome to the new era of language learning</p>
        <p align="center" style={{ padding: 0, margin: 0 }}>LanguageLeap includes essential tools you need to become fluent</p>
      </div>

      <div id="about">
        <p align="center" style={{ fontWeight: 'bold', fontSize: '40px', margin: '0', marginTop: '5%' }}>Success Stories</p>
        <p align="center" style={{ padding: 0, margin: 0 }}>Real stories from real users of LanguageLeap:</p>
      </div>

      <div id="services">
        <p align="center" style={{ fontWeight: 'bold', fontSize: '40px', margin: '0', marginTop: '5%' }}>FAQ</p>
      </div>

      <footer className="foot">
        <div className="deets">
          {/* Footer Details */}
        </div>
        <hr />
        <p align="center">@LanguageLeap | Terms & Conditions | Privacy</p>
      </footer>
    </div>
  );
}

export default HomePage;