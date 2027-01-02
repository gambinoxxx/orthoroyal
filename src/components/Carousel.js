/**
 * DESIGN C — "Editorial Depth"
 * Deep charcoal/slate background. Full-bleed image right column.
 * Magazine-inspired typography, large counter numerals, sophisticated motion.
 */

import React, { useState, useEffect, useRef, useCallback } from "react";
import { Link } from "react-router-dom";
import { PHONE_DISPLAY, PHONE_LINK, WHATSAPP_LINK } from "../site";

const SIZES = "(max-width: 991px) 100vw, 50vw";
// The first image is also preloaded in scripts/prerender.js - keep them in step.
const slides = [
  { src: "/img/hero-1-720.webp", srcSet: "/img/hero-1-480.webp 480w, /img/hero-1-720.webp 720w", label: "Advanced Prosthetics" },
  { src: "/img/hero-2-480.webp", label: "Precision Engineering" },
  { src: "/img/hero-3-1200.webp", srcSet: "/img/hero-3-640.webp 640w, /img/hero-3-1200.webp 1200w", label: "Restoring Mobility" },
  { src: "/img/hero-4-720.webp", srcSet: "/img/hero-4-480.webp 480w, /img/hero-4-720.webp 720w", label: "Empowering Lives" },
];

const CarouselC = () => {
  const [current, setCurrent] = useState(0);
  const [animating, setAnimating] = useState(false);
  // Only the first photo loads with the page; the rest follow once it has finished.
  const [loadAll, setLoadAll] = useState(false);
  const intervalRef = useRef(null);

  useEffect(() => {
    const start = () => setLoadAll(true);
    if (document.readyState === "complete") {
      start();
      return;
    }
    window.addEventListener("load", start, { once: true });
    return () => window.removeEventListener("load", start);
  }, []);

  const goTo = useCallback((dir, index = null) => {
    if (animating) return;
    setAnimating(true);
    if (index !== null) setCurrent(index);
    else setCurrent((prev) => dir === "next" ? (prev + 1) % slides.length : (prev - 1 + slides.length) % slides.length);
    setTimeout(() => {
      setAnimating(false);
    }, 800);
  }, [animating]);

  const stopAuto = useCallback(() => { if (intervalRef.current) clearInterval(intervalRef.current); }, []);
  const startAuto = useCallback(() => {
    stopAuto();
    intervalRef.current = setInterval(() => goTo("next"), 5000);
  }, [goTo, stopAuto]);

  useEffect(() => { startAuto(); return () => stopAuto(); }, [startAuto, stopAuto]);

  const handleDotClick = (i) => { stopAuto(); goTo(i > current ? "next" : "prev", i); };

  return (
    <>
      <section id="hero-c">
        {/* LEFT */}
        <div className="c-left">
          <div className="c-main">
            <div className="c-eyebrow">
              <span className="c-eyebrow-dot" />
              <span className="c-eyebrow-text">Prosthetics & Orthotics</span>
            </div>

            <h1 className="c-title">
              Beyond<br />
              <span className="c-title-blue">
                <span className="c-ghost" aria-hidden="true">Limits</span>
                Limits
              </span>
            </h1>

            <p className="c-desc">
              We design prosthetic solutions that don't just restore function —
              they ignite possibility. With fresh thinking and technical excellence,
              we ensure your abilities always outshine your disabilities.
            </p>

            <div className="c-actions">
              <Link to="/contact" className="c-btn">
                <span>Book a Consultation</span>
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M5 12h14M12 5l7 7-7 7"/>
                </svg>
              </Link>
              <a href={WHATSAPP_LINK} className="c-btn c-btn--whatsapp" target="_blank" rel="noreferrer">
                <i className="bi bi-whatsapp"></i>
                <span>WhatsApp Us</span>
              </a>
            </div>
            <p className="c-call">
              Or call <a href={PHONE_LINK}>{PHONE_DISPLAY}</a>
            </p>
          </div>

          <div className="c-bottom">
            <div className="c-stat">
              <div className="c-stat-val">15+</div>
              <div className="c-stat-lbl">Years Experience</div>
            </div>
            <div className="c-stat">
              <div className="c-stat-val">300+</div>
              <div className="c-stat-lbl">Lives Changed</div>
            </div>
            <div className="c-stat">
              <div className="c-stat-val">98%</div>
              <div className="c-stat-lbl">Satisfaction</div>
            </div>
          </div>
        </div>

        {/* RIGHT: Full bleed image */}
        <div className="c-right">
          {slides.map((s, i) => (
            <div key={i} className={`c-slide${i === current ? " active" : ""}`}>
              {(i === 0 || loadAll) && (
                <img src={s.src} srcSet={s.srcSet} sizes={SIZES} alt={s.label} />
              )}
              <div className="c-controls">
                <div className="c-slide-info">
                  <div className="c-slide-num">{String(i + 1).padStart(2, '0')}</div>
                  <div className="c-slide-lbl">{s.label}</div>
                </div>
              </div>
            </div>
          ))}
          
          {/* Dots */}
          <div className="c-dots">
            {slides.map((_, i) => (
              <button
                key={i}
                className={`c-dot${i === current ? " active" : ""}`}
                onClick={() => handleDotClick(i)}
                aria-label={`Slide ${i + 1}`}
              />
            ))}
          </div>

          {/* Nav */}
          <div style={{ position: 'absolute', bottom: 28, right: 92, display: 'flex', gap: 8, zIndex: 10 }}>
            <button
              className="c-nav-btn"
              onClick={() => { stopAuto(); goTo("prev"); }}
              aria-label="Previous"
            >&#8249;</button>
            <button
              className="c-nav-btn"
              onClick={() => { stopAuto(); goTo("next"); }}
              aria-label="Next"
            >&#8250;</button>
          </div>
        </div>
      </section>
    </>
  );
};

export default CarouselC;
