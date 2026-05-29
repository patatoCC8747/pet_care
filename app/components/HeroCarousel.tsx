"use client";

import { useEffect, useState } from "react";

const slides = [
  {
    label: "接待零售区",
    image: "/assets/store-reception.png",
  },
  {
    label: "洗护美容区",
    image: "/assets/store-grooming.png",
  },
  {
    label: "VIP护理区",
    image: "/assets/store-vip-suite.png",
  },
];

export function HeroCarousel() {
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const interval = window.setInterval(() => {
      setCurrentSlide((slide) => (slide + 1) % slides.length);
    }, 5200);

    return () => window.clearInterval(interval);
  }, []);

  return (
    <>
      <div className="hero-carousel" aria-hidden="true">
        {slides.map((slide, index) => (
          <div
            className={`hero-slide${currentSlide === index ? " is-active" : ""}`}
            key={slide.label}
            style={{ backgroundImage: `url("${slide.image}")` }}
          />
        ))}
      </div>
      <div className="hero-dots" aria-label="店内环境轮播图">
        {slides.map((slide, index) => (
          <button
            aria-label={slide.label}
            className={`hero-dot${currentSlide === index ? " is-active" : ""}`}
            key={slide.label}
            onClick={() => setCurrentSlide(index)}
            type="button"
          />
        ))}
      </div>
    </>
  );
}
