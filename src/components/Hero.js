import { useState } from "react";
import { Link } from "react-router-dom";

import storefront from "../assets/images/himas-night.webp";
import breakfast from "../assets/images/string-hoppers-and-coconut.jpg";
import bread from "../assets/images/bread.jpg";
import tea from "../assets/images/tea.jpg";

const slides = [
  [storefront, "Himas Hotel & Bake House"],
  [breakfast, "String hoppers & coconut"],
  [bread, "Fresh bread"],
  [tea, "Tea time"],
];

export default function Hero() {
  const [i, set] = useState(0);

  const nextSlide = () => {
    set((prev) => (prev + 1) % slides.length);
  };

  const previousSlide = () => {
    set((prev) => (prev - 1 + slides.length) % slides.length);
  };

  return (
    <section className="hero">

      {/* Background Image */}

      <img
        src={slides[i][0]}
        alt={slides[i][1]}
        style={{
          objectFit: "cover",
          objectPosition: i === 0 ? "75% center" : "center",
        }}
      />

      {/* Hero Content */}

      <div className="wrap intro">
        <small>Palamunai · Sri Lanka</small>

        <h1>
          Himas Hotel
          <br />
          <em>& Bake House</em>
        </h1>

        <p>
          Start early with string hoppers and curry. Come back
          for warm bread, crispy rolls and a cup of milk tea.
        </p>

        {/* Buttons */}

        <Link className="btn gold" to="/menu">
          Explore menu →
        </Link>

        <Link className="visit" to="/contact">
          Find us ↗
        </Link>

        {/* Image Slider */}

        <div className="slides">

          <span aria-live="polite">
            {String(i + 1).padStart(2, "0")}
            {"　/　"}
            {String(slides.length).padStart(2, "0")}
            {"　·　"}
            {slides[i][1]}
          </span>

          <button
            aria-label="Previous photo"
            onClick={previousSlide}
          >
            ←
          </button>

          <button
            aria-label="Next photo"
            onClick={nextSlide}
          >
            →
          </button>

        </div>
      </div>
    </section>
  );
}