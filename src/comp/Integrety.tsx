import React from 'react';

const values = [
  { label: 'Integrity', description: 'Honest counsel you can rely on, every time.' },
  { label: 'Justice', description: 'Relentless advocacy for what is right and fair.' },
  { label: 'Excellence', description: 'Meticulous preparation and strategic execution.' },
];

function Integrety() {
  return (
    <section className="bg-white py-16 sm:py-20 md:py-28">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 md:px-8">
        <div className="text-center">
          <span className="section-label">Our Story</span>
          <h2 className="section-title mt-3">Who We Are</h2>
        </div>

        <div className="mt-8 space-y-5 text-base leading-relaxed text-slate-600 sm:mt-10 sm:space-y-6 sm:text-lg">
          <p>
            Lifeline Counsel was founded on a simple belief: everyone deserves access to exceptional
            legal representation. What began as a small practice has grown into a respected full-service
            firm serving individuals, families, and businesses across Alabama and beyond.
          </p>
          <p>
            Our attorneys bring decades of combined experience across corporate law, family matters,
            criminal defense, personal injury, real estate, and immigration. We don&apos;t just practice law.
            We build relationships founded on trust, transparency, and results.
          </p>
          <p>
            When life throws its hardest challenges your way, Lifeline Counsel is the partner you
            can count on. We listen first, strategize carefully, and fight fiercely for the outcomes
            you deserve.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-3 sm:gap-6">
          {values.map((value) => (
            <div
              key={value.label}
              className="rounded-2xl border border-brand-900 bg-brand-900 p-6 text-center text-white sm:p-8"
            >
              <h3 className="font-display text-xl font-semibold text-white sm:text-2xl">{value.label}</h3>
              <p className="mt-3 text-sm leading-relaxed text-slate-300">{value.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Integrety;
