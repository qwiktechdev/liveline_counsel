import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { SITE, STATS } from '../config/site';

const heroImages = [
  'https://images.unsplash.com/photo-1589829545856-d10d557cf95f?w=1600&q=80',
  'https://images.unsplash.com/photo-1450101499163-c8848c66ca85?w=1600&q=80',
  'https://images.unsplash.com/photo-1505664194772-6be7ac7a2c77?w=1600&q=80',
];

const Banner: React.FC = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % heroImages.length);
    }, 6000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section className="relative min-h-[88vh] overflow-hidden sm:min-h-[92vh]">
      {heroImages.map((image, index) => (
        <div
          key={image}
          className={`absolute inset-0 bg-cover bg-center transition-opacity duration-1000 ${
            index === currentIndex ? 'opacity-100' : 'opacity-0'
          }`}
          style={{ backgroundImage: `url('${image}')` }}
        />
      ))}

      <div className="absolute inset-0 bg-hero-gradient" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_30%,rgba(148,163,184,0.12),transparent_50%)]" />

      <div className="relative z-10 mx-auto flex min-h-[72vh] max-w-7xl flex-col justify-center px-4 pb-24 pt-8 sm:min-h-[80vh] sm:px-6 sm:pb-28 md:px-8">
        <div className="max-w-3xl animate-slide-up">
          <span className="section-label-light mb-4 inline-block rounded-full border border-white/20 px-4 py-1.5 sm:mb-6">
            Trusted Legal Advocates
          </span>
          <h1 className="font-display text-4xl font-semibold leading-[1.12] tracking-tight text-white sm:text-5xl md:text-6xl lg:text-7xl">
            Justice Starts With{' '}
            <span className="text-brand-200">Strong Counsel</span>
          </h1>
          <p className="mt-4 max-w-xl text-base leading-relaxed text-slate-300 sm:mt-6 sm:text-lg md:text-xl">
            {SITE.tagline} We provide strategic representation across corporate, family, criminal, and civil law, with the dedication your case deserves.
          </p>
          <div className="mt-8 flex w-full flex-col gap-3 sm:mt-10 sm:w-auto sm:flex-row sm:flex-wrap sm:gap-4">
            <Link to="/Contact-us" className="btn-accent w-full sm:w-auto sm:!px-8">
              Book Consultation
            </Link>
            <Link to="/services" className="btn-outline-light w-full sm:w-auto sm:!px-8">
              Our Practice Areas
            </Link>
          </div>
        </div>

        <div className="absolute bottom-6 left-1/2 flex -translate-x-1/2 gap-2 sm:bottom-8">
          {heroImages.map((_, index) => (
            <button
              key={index}
              type="button"
              onClick={() => setCurrentIndex(index)}
              className={`h-1.5 rounded-full transition-all ${
                index === currentIndex ? 'w-8 bg-white' : 'w-3 bg-white/30'
              }`}
              aria-label={`Go to slide ${index + 1}`}
            />
          ))}
        </div>
      </div>

      <div className="relative z-10 border-t border-white/10 bg-brand-950/85 backdrop-blur-sm">
        <div className="mx-auto grid max-w-7xl grid-cols-2 gap-4 px-4 py-8 sm:gap-6 sm:py-10 md:grid-cols-4 md:px-8">
          {STATS.map((stat) => (
            <div key={stat.label} className="text-center md:text-left">
              <p className="font-display text-2xl font-semibold text-white sm:text-3xl md:text-4xl">{stat.value}</p>
              <p className="mt-1 text-[10px] uppercase tracking-wider text-slate-400 sm:text-xs">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Banner;
