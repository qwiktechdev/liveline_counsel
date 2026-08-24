import React from 'react';
import { Link } from 'react-router-dom';
import { PRACTICE_AREAS } from '../config/site';

const OurService: React.FC = () => {
  const featured = PRACTICE_AREAS.slice(0, 4);

  return (
    <section className="bg-brand-950 py-16 text-white sm:py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 md:px-8">
        <div className="mx-auto mb-10 max-w-2xl text-center sm:mb-14">
          <span className="section-label-light">Practice Areas</span>
          <h2 className="section-title-light mt-3">Comprehensive Legal Services</h2>
          <p className="mt-4 text-base text-slate-400 sm:text-lg">
            From boardroom negotiations to courtroom battles, we protect what matters most.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 sm:gap-6 lg:grid-cols-4">
          {featured.map((service, index) => (
            <article
              key={service.title}
              className="group overflow-hidden rounded-2xl border border-white/10 bg-white/[0.03] transition hover:border-white/25 hover:bg-white/[0.06]"
            >
              <div className="relative h-44 overflow-hidden sm:h-52">
                <img
                  src={service.image}
                  alt={service.title}
                  className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-brand-950 via-brand-950/40 to-transparent" />
                <span className="absolute left-4 top-4 rounded-full bg-white/10 px-3 py-1 text-xs font-semibold uppercase tracking-widest text-white backdrop-blur-sm">
                  0{index + 1}
                </span>
              </div>
              <div className="p-4 sm:p-5">
                <h3 className="font-display text-lg font-semibold sm:text-xl">{service.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-400">{service.description}</p>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-10 text-center sm:mt-12">
          <Link to="/services" className="btn-accent w-full sm:w-auto">
            View All Services
          </Link>
        </div>
      </div>
    </section>
  );
};

export default OurService;
