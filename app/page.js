"use client";

import Image from "next/image";
import { useState } from "react";

export default function Home() {

  // YAMAHA MODELS

  const models = [
    {
      name: "R15 V4",
      category: "SUPERSPORT",
      description:
        "Experience racing-inspired performance with an aggressive supersport design.",
      image: "/bike.png.png",
      defaultColor: "blue",
    },
    {
      name: "MT-15",
      category: "HYPER NAKED",
      description:
        "Bold streetfighter styling combined with thrilling everyday performance.",
      image: "/models/yamaha2.png",
      defaultColor: "blue",
    },
    {
      name: "FZ-S FI",
      category: "STREET SERIES",
      description:
        "Stylish looks, comfortable riding and smooth performance for the city.",
      image: "/models/yamaha3.png",
      defaultColor: "black",
    },
  ];


  // SELECTED BIKE STATE

  const [selectedBike, setSelectedBike] = useState(models[0]);


  // BIKE COLOUR STATE

  const [bikeColor, setBikeColor] = useState(models[0].defaultColor);


  // COLOUR FILTERS

  const bikeFilters = {
    red: "none",
    blue: "hue-rotate(180deg)",
    black: "grayscale(100%)",
    yellow: "none",
  };


  // EXPLORE MODEL FUNCTION

  const exploreModel = (model) => {

    setSelectedBike(model);

    // Apply selected model's default colour
    setBikeColor(model.defaultColor);

    // Scroll to bike viewer
    setTimeout(() => {

      const viewer = document.getElementById("bike-viewer");

      if (viewer) {
        viewer.scrollIntoView({
          behavior: "smooth",
          block: "start",
        });
      }

    }, 100);

  };


  return (

    <main>

      {/* NAVBAR */}

      <nav className="navbar">

        <div className="logo">
          YAMAHA<span>.</span>
        </div>

        <div className="nav-links">

          <a href="#home">Home</a>

          <a href="#models">Models</a>

          <a href="#specifications">Specifications</a>

          <a href="#features">Features</a>

          <a href="#test-ride">Test Ride</a>

        </div>

        <a href="#test-ride" className="nav-button">
          BOOK NOW
        </a>

      </nav>


      {/* HERO SECTION */}

      <section className="hero" id="home">

        <div className="red-glow"></div>

        <div className="background-title">
          R15
        </div>

        <div className="hero-content">

          <div className="hero-text">

            <p className="hero-tag">
              <span></span> RACING DNA
            </p>

            <h1>
              OWN THE
              <br />
              <span>STREETS.</span>
            </h1>

            <p className="hero-description">

              Experience the perfect combination of speed,
              technology and aggressive racing design.
              Built for those who live beyond limits.

            </p>

            <div className="hero-buttons">

              <a
                href="#models"
                className="primary-button"
              >
                EXPLORE MODELS
              </a>

              <a
                href="#specifications"
                className="secondary-button"
              >
                DISCOVER MORE
              </a>

            </div>

          </div>


          {/* HERO BIKE IMAGE */}

          <div className="bike-container">

            <Image
              src="/bike.png.png"
              alt="Yamaha R15 V4 motorcycle"
              width={1000}
              height={650}
              priority
              className="bike-image"
            />

          </div>


          {/* HERO BIKE DETAILS */}

          <div className="hero-details">

            <p>RACING PERFORMANCE</p>

            <h2>R15 V4</h2>

            <span>ENGINEERED TO EXCITE</span>

          </div>

        </div>

      </section>


      {/* SPECIFICATIONS SECTION */}

      <section
        className="specifications"
        id="specifications"
      >

        <div className="section-heading">

          <p className="section-tag">
            BUILT FOR PERFORMANCE
          </p>

          <h2>
            POWER MEETS <span>PRECISION</span>
          </h2>

          <p>
            Discover the engineering behind the Yamaha R15.
          </p>

        </div>


        <div className="spec-grid">

          <div className="spec-card">

            <h3>155cc</h3>

            <p>ENGINE CAPACITY</p>

          </div>


          <div className="spec-card">

            <h3>18.4 PS</h3>

            <p>MAX POWER</p>

          </div>


          <div className="spec-card">

            <h3>14.2 Nm</h3>

            <p>MAX TORQUE</p>

          </div>


          <div className="spec-card">

            <h3>6 SPEED</h3>

            <p>TRANSMISSION</p>

          </div>

        </div>

      </section>


      {/* MODELS SECTION */}

      <section
        className="models-section"
        id="models"
      >

        <div className="section-heading models-heading">

          <p className="section-tag">
            EXPLORE THE COLLECTION
          </p>

          <h2>
            OUR <span>MODELS</span>
          </h2>

          <p>
            Discover the perfect combination of performance,
            design and technology.
          </p>

        </div>


        {/* MODEL CARDS */}

        <div className="models-grid">

          {models.map((model) => (

            <div
              className="model-card"
              key={model.name}
            >

              <div className="model-image">

                <Image
                  src={model.image}
                 alt={`Yamaha ${model.name}`}
                  width={500}
                  height={350}
                />

              </div>


              <div className="model-info">

                <p className="model-category">
                  {model.category}
                </p>

                <h3>{model.name}</h3>

                <p className="model-description">
                  {model.description}
                </p>


                {/* EXPLORE MODEL BUTTON */}

                <button
                  type="button"
                  className={`model-button ${
    model.name === "R15 V4" ? "r15-button" : ""
  }`}
                  onClick={() => exploreModel(model)}
                >
                  EXPLORE MODEL →
                </button>

              </div>

            </div>

          ))}

        </div>

      </section>


      {/* DYNAMIC BIKE VIEWER SECTION */}

      <section
        className="bike-viewer"
        id="bike-viewer"
      >

        <div className="section-heading">

          <p className="section-tag">
            DESIGNED TO STAND OUT
          </p>

          <h2>
            EVERY DETAIL <span>MATTERS</span>
          </h2>

          <p>
            Explore your selected Yamaha motorcycle.
            Choose the colour that matches your style.
          </p>


          {/* SELECTED BIKE NAME */}

          <h3 className="selected-bike-name">
            {selectedBike.name}
          </h3>


          {/* SELECTED BIKE CATEGORY */}

          <p className="selected-bike-category">
            {selectedBike.category}
          </p>

        </div>


        {/* SELECTED BIKE IMAGE */}

        <div className="viewer-image">

          <Image
            key={selectedBike.image}
            src={selectedBike.image}
            alt={`Yamaha ${selectedBike.name}`}
            width={900}
            height={550}
            style={{
              filter: bikeFilters[bikeColor],
              transition: "filter 0.4s ease",
            }}
          />

        </div>


        {/* COLOUR SELECTOR */}

        <div className="color-selector">

          <p>CHOOSE YOUR STYLE</p>

          <div className="color-options">


            {/* RED */}

            <button
              type="button"
              className={`color-circle red ${
                bikeColor === "red" ? "selected" : ""
              }`}
              onClick={() => setBikeColor("red")}
              aria-label="Red"
              aria-pressed={bikeColor === "red"}
            />


            {/* YELLOW */}

           


            {/* BLUE */}

            <button
              type="button"
              className={`color-circle blue ${
                bikeColor === "blue" ? "selected" : ""
              }`}
              onClick={() => setBikeColor("blue")}
              aria-label="Blue"
              aria-pressed={bikeColor === "blue"}
            />


            {/* BLACK */}

            <button
              type="button"
              className={`color-circle black ${
                bikeColor === "black" ? "selected" : ""
              }`}
              onClick={() => setBikeColor("black")}
              aria-label="Black"
              aria-pressed={bikeColor === "black"}
            />

          </div>

        </div>

      </section>


      {/* FEATURES SECTION */}

      <section
        className="features-section"
        id="features"
      >

        <div className="section-heading">

          <p className="section-tag">
            TECHNOLOGY AND INNOVATION
          </p>

          <h2>
            BUILT FOR <span>THE THRILL</span>
          </h2>

          <p>
            Technology that makes every ride unforgettable.
          </p>

        </div>


        <div className="features-grid">


          <div className="feature-card">

            <div className="feature-number">
              01
            </div>

            <h3>VVA TECHNOLOGY</h3>

            <p>
              Variable Valve Actuation delivers strong
              performance across different engine speeds.
            </p>

          </div>


          <div className="feature-card">

            <div className="feature-number">
              02
            </div>

            <h3>ASSIST & SLIPPER CLUTCH</h3>

            <p>
              Experience smoother gear shifts and
              improved control while riding.
            </p>

          </div>


          <div className="feature-card">

            <div className="feature-number">
              03
            </div>

            <h3>DUAL CHANNEL ABS</h3>

            <p>
              Enhanced braking control and confidence
              on different road conditions.
            </p>

          </div>

        </div>

      </section>


      {/* TEST RIDE SECTION */}

      <section
        className="test-ride"
        id="test-ride"
      >

        <div className="test-ride-content">

          <p className="section-tag">
            YOUR NEXT RIDE STARTS HERE
          </p>

          <h2>
            READY TO <span>RIDE?</span>
          </h2>

          <p>
            Experience the thrill of Yamaha.
            Find your perfect machine and take the next step.
          </p>

          <a
            href="mailto:info@example.com"
            className="primary-button"
          >
            BOOK A TEST RIDE →
          </a>

        </div>

      </section>


      {/* FOOTER */}

      <footer className="footer">

      
        <div className="footer-logo">
          YAMAHA<span>.</span>
        </div>

        <p>REVS YOUR HEART.</p>


        <div className="footer-links">

          <a href="#home">Home</a>

          <a href="#models">Models</a>

          <a href="#features">Features</a>

          <a href="#test-ride">Contact</a>

        </div>


        <div className="footer-bottom">

          © 2026 Yamaha Landing Page. Designed for demonstration.

        </div>

      </footer>

    </main>

  );

}