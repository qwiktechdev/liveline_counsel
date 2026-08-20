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
    <section className="relative min-h-[92vh] overflow-hidden">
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
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_30%,rgba(201,169,98,0.12),transparent_50%)]" />

      <div className="relative z-10 mx-auto flex min-h-[92vh] max-w-7xl flex-col justify-center px-4 md:px-8">
        <div className="max-w-3xl animate-slide-up">
          <span className="section-label mb-6 inline-block border border-accent-400/30 px-4 py-1.5 text-accent-400">
            Trusted Legal Advocates
          </span>
          <h1 className="font-display text-5xl font-semibold leading-[1.1] tracking-tight text-white md:text-7xl">
            Justice Starts With{' '}
            <span className="text-accent-400">Strong Counsel</span>
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-slate-300 md:text-xl">
            {SITE.tagline} We provide strategic representation across corporate, family, criminal, and civil law — with the dedication your case deserves.
          </p>
          <div className="mt-10 flex flex-wrap gap-4">
            <Link to="/Contact-us" className="btn-accent !px-8">
              Book Consultation
            </Link>
            <Link
              to="/services"
              className="btn-secondary !rounded-none !border-white/20 !bg-transparent !px-8 !text-white hover:!border-accent-400 hover:!bg-white/5 hover:!text-accent-400"
            >
              Our Practice Areas
            </Link>
          </div>
        </div>

        <div className="absolute bottom-8 left-1/2 flex -translate-x-1/2 gap-2">
          {heroImages.map((_, index) => (
            <button
              key={index}
              type="button"
              onClick={() => setCurrentIndex(index)}
              className={`h-1 rounded-full transition-all ${
                index === currentIndex ? 'w-10 bg-accent-400' : 'w-4 bg-white/30'
              }`}
              aria-label={`Go to slide ${index + 1}`}
            />
          ))}
        </div>
      </div>

      <div className="relative z-10 border-t border-white/10 bg-brand-950/80 backdrop-blur-sm">
        <div className="mx-auto grid max-w-7xl grid-cols-2 gap-6 px-4 py-10 md:grid-cols-4 md:px-8">
          {STATS.map((stat) => (
            <div key={stat.label} className="text-center md:text-left">
              <p className="font-display text-3xl font-semibold text-accent-400 md:text-4xl">{stat.value}</p>
              <p className="mt-1 text-xs uppercase tracking-wider text-slate-400">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Banner;
