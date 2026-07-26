import { useState, useEffect } from "react";
import "./header.css";
import {Link} from 'react-router-dom'

import slide1 from "../../assets/header1.webp";
import slide2 from "../../assets/header2.avif";
import slide3 from "../../assets/header3.avif";
import Button from "../Button/Button";

const slides = [
  {
    image: slide1,
    title: "Excellent Services for Your Success",
    subtitle: "We deliver innovative digital solutions that help your business grow and stand out online.",
  },
  {
    image: slide2,
    title: "Excellent Services for Your Success",
    subtitle: "We deliver innovative digital solutions that help your business grow and stand out online.",
  },
  {
    image: slide3,
    title: "Empowering Your Digital Growth",
    subtitle: "Our expert team builds scalable, high-performance websites tailored to your goals.",
  },
];

const Header = () => {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % slides.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  const prevSlide = () => {
    setIndex((index - 1 + slides.length) % slides.length);
  };

  const nextSlide = () => {
    setIndex((index + 1) % slides.length);
  };

  return (
    <div className="carousel">
      {slides.map((slide, i) => (
        <div
          key={i}
          className={`slide ${i === index ? "active" : ""}`}
          style={{ backgroundImage: `url(${slide.image})` }}
        >
          <div className="overlay">
            <div className="content">
              <h1>{slide.title}</h1>
              <p>{slide.subtitle}</p>
              <Link to='/about'>
              <Button text='Explore Menu' style={{width:'190px'}}/>
              </Link>
            </div>
          </div>
        </div>
      ))}

      {/* Arrows */}
      <button className="arrow left" onClick={prevSlide}>
        ❮
      </button>
      <button className="arrow right" onClick={nextSlide}>
        ❯
      </button>

      {/* Dots */}
      <div className="dots">
        {slides.map((_, i) => (
          <span
            key={i}
            className={i === index ? "dot active" : "dot"}
            onClick={() => setIndex(i)}
          />
        ))}
      </div>
    </div>
  );
};

export default Header;