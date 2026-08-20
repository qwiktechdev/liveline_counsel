import React from 'react';
import { Link } from 'react-router-dom';
import { PRACTICE_AREAS } from '../config/site';

const OurService: React.FC = () => {
  const featured = PRACTICE_AREAS.slice(0, 4);

  return (
    <section className="bg-brand-950 py-20 text-white md:py-28">
      <div className="mx-auto max-w-7xl px-4 md:px-8">
        <div className="mx-auto mb-14 max-w-2xl text-center">
          <span className="section-label">Practice Areas</span>
          <h2 className="section-title mt-3 text-white">Comprehensive Legal Services</h2>
          <p className="mt-4 text-lg text-slate-400">
            From boardroom negotiations to courtroom battles — we protect what matters most.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {featured.map((service, index) => (
            <article
              key={service.title}
              className="group overflow-hidden border border-white/10 bg-white/[0.03] transition hover:border-accent-400/40 hover:bg-white/[0.06]"
            >
              <div className="relative h-52 overflow-hidden">
                <img
                  src={service.image}
                  alt={service.title}
                  className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-brand-950 via-brand-950/40 to-transparent" />
                <span className="absolute left-4 top-4 text-xs font-semibold uppercase tracking-widest text-accent-400">
                  0{index + 1}
                </span>
              </div>
              <div className="p-5">
                <h3 className="font-display text-xl font-semibold">{service.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-400">{service.description}</p>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-12 text-center">
          <Link to="/services" className="btn-accent">
            View All Services
          </Link>
        </div>
      </div>
    </section>
  );
};

export default OurService;
