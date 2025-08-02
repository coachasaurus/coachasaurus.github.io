// App.js – Full Version with Home Run Derby Page and PayPal Removed
import React, { useState } from "react";
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import "./styles.css";

function Home() {
  const [homeIntro, setHomeIntro] = useState(
    "Where baseball and consistency meet to create success! 50% of our profits will go to charities!"
  );
  return (
    <div className="container">
      <h1>Welcome to Coachasaurus</h1>
      <textarea
        value={homeIntro}
        onChange={(e) => setHomeIntro(e.target.value)}
        className="editable-textarea"
      />
      <img />
      <img />
    </div>
  );
}

function Services() {
  return (
    <div className="container">
      <h1>Our Coachasaurus Services</h1>
      <ul className="service-list">
        <li>🏆 Two-on-One Baseball Training (Check Booking Tab!)</li>
        <li>⚾ Hitting, Pitching, & Fielding Drills</li>
        <li>💵 $20 per 45 Minute Session (50% Will Go To Charity)!</li>
      </ul>
    </div>
  );
}

function Booking() {
  return (
    <div className="container">
      <h1>Book a Coachasaurus Session</h1>
      <p>Fill out the form below to schedule your session.</p>
      <iframe
        src="https://docs.google.com/forms/d/e/1FAIpQLSdggNP5FFkj5ObvGrVP3xfd0g0XOtepJ_mAG4KHM1K4PMmAKA/viewform?embedded=true"
        width="100%"
        height="700px"
        className="iframe-box"
        frameBorder="0"
        title="Booking Form"
      ></iframe>
    </div>
  );
}

function Donation() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    item: "",
    message: "",
    image: null,
  });

  const handleChange = (e) => {
    const { name, value, files } = e.target;
    setFormData({ ...formData, [name]: name === "image" ? files[0] : value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Thank you for your donation! We will contact you soon.");
    setFormData({ name: "", email: "", item: "", message: "", image: null });
  };

  return (
    <div className="container">
      <h1>Donate Baseball Equipment</h1>
      <p>Help young athletes by donating new or gently used baseball gear.</p>
      <form onSubmit={handleSubmit} className="donation-form">
        <input
          type="text"
          name="name"
          placeholder="Your Name"
          value={formData.name}
          onChange={handleChange}
          required
        />
        <input
          type="email"
          name="email"
          placeholder="Your Email"
          value={formData.email}
          onChange={handleChange}
          required
        />
        <input
          type="text"
          name="item"
          placeholder="What are you donating?"
          value={formData.item}
          onChange={handleChange}
          required
        />
        <textarea
          name="message"
          placeholder="Additional details (optional)"
          value={formData.message}
          onChange={handleChange}
        ></textarea>
        <input
          type="file"
          name="image"
          accept="image/*"
          onChange={handleChange}
        />
        {formData.image && (
          <p className="file-name">Selected File: {formData.image.name}</p>
        )}
        <button type="submit" className="btn-submit">
          Submit Donation
        </button>
      </form>
    </div>
  );
}

function AboutUs() {
  const [aboutText, setAboutText] = useState(
    "We are Noah and Romir, two dedicated 15 year olds on a mission to create a platform where young players can improve themselves with consistent, hard work. We both play on the USA Prime 15u team.  "
  );
  return (
    <div className="container">
      <h1>About Coachasaurus</h1>
      <textarea
        value={aboutText}
        onChange={(e) => setAboutText(e.target.value)}
        className="editable-textarea"
      />
      <p></p>
    </div>
  );
}

function Tutoring() {
  const [betaMessage, setBetaMessage] = useState(
    "🚧 This section is in beta — exciting things are on the way! 🚀"
  );
  return (
    <div className="container tutoring-beta">
      <h1>Coachasaurus Tutoring</h1>
      <p className="tagline">
        Academic coaching built by athletes, for students.
      </p>
      <textarea
        value={betaMessage}
        onChange={(e) => setBetaMessage(e.target.value)}
        className="editable-textarea"
      />
      <div className="tutoring-placeholder">
        <p className="coming-soon">
          More features, subjects, and tutors coming soon...
        </p>
      </div>
    </div>
  );
}

function HomerunDerby() {
  return (
    <div className="container">
      <h1>Moonshot Mania Derby</h1>
      <p className="redirect-message">
        Check out our exciting new Homerun Derby experience:
      </p>
      <a
        href="https://sites.google.com/view/moonshot-mania/home"
        target="_blank"
        rel="noopener noreferrer"
        className="homerun-button"
      >
        Visit Homerun Derby
      </a>
    </div>
  );
}

function App() {
  return (
    <Router>
      <nav className="navbar">
        <div className="nav-links">
          <Link to="/">Home</Link>
          <Link to="/services">Services</Link>
          <Link to="/booking">Book</Link>
          <Link to="/donation">Donate</Link>
          <Link to="/about">About</Link>
          <Link to="/tutoring">Tutoring</Link>
          <Link to="/homerun-derby">Moonshot Mania Derby</Link>
        </div>
      </nav>

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/services" element={<Services />} />
        <Route path="/booking" element={<Booking />} />
        <Route path="/donation" element={<Donation />} />
        <Route path="/about" element={<AboutUs />} />
        <Route path="/tutoring" element={<Tutoring />} />
        <Route path="/homerun-derby" element={<HomerunDerby />} />
      </Routes>
    </Router>
  );
}

export default App;
