import React from 'react';
import { FaSearch, FaFileContract, FaGavel, FaHandshake } from 'react-icons/fa';
import { Link } from 'react-router-dom';

const steps = [
  {
    icon: FaSearch,
    title: 'Free Case Evaluation',
    description: 'We begin with a confidential consultation to understand your situation, goals, and legal options.',
  },
  {
    icon: FaFileContract,
    title: 'Strategic Planning',
    description: 'Our team develops a tailored legal strategy designed to achieve the best possible outcome.',
  },
  {
    icon: FaGavel,
    title: 'Skilled Representation',
    description: 'Whether negotiating a settlement or presenting before a judge, we advocate with precision and passion.',
  },
  {
    icon: FaHandshake,
    title: 'Resolution & Support',
    description: 'We guide you through to resolution and remain available for ongoing counsel as your needs evolve.',
  },
];

const HowWeWork: React.FC = () => {
  return (
    <section className="bg-slate-50 py-16 sm:py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 md:px-8">
        <div className="mx-auto mb-10 max-w-2xl text-center sm:mb-14">
          <span className="section-label">Our Process</span>
          <h2 className="section-title mt-3">How we work with you</h2>
          <p className="mt-4 text-slate-600">
            A clear, client-centered approach from first call to final resolution.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-8 sm:gap-12 lg:grid-cols-2">
          <div className="space-y-5 sm:space-y-6">
            <div className="overflow-hidden rounded-2xl border border-slate-200 shadow-card">
              <img
                src="https://images.unsplash.com/photo-1589829545856-d10d557cf95f?w=900&q=80"
                alt="Legal consultation"
                className="w-full object-cover"
              />
            </div>
            <div className="rounded-2xl border border-brand-900 bg-brand-900 p-6 text-slate-200 sm:p-8">
              <p className="text-sm leading-relaxed sm:text-base">
                At Lifeline Consult, we are more than attorneys. We are advocates, advisors, and allies.
                Your success is our mission, and we measure our work by the outcomes we deliver for you.
              </p>
              <Link to="/Contact-us" className="btn-accent mt-6 inline-flex w-full sm:w-auto">
                Book Consultation
              </Link>
            </div>
          </div>

          <div className="space-y-4 sm:space-y-6">
            {steps.map((step, index) => {
              const Icon = step.icon;
              return (
                <div key={step.title} className="flex gap-4 rounded-2xl border border-slate-200 bg-white p-5">
                  <div className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-xl bg-brand-900 text-white">
                    <Icon className="text-xl" />
                  </div>
                  <div>
                    <span className="text-xs font-semibold uppercase tracking-wider text-brand-500">
                      Step 0{index + 1}
                    </span>
                    <h3 className="font-semibold text-brand-900">{step.title}</h3>
                    <p className="mt-1 text-sm text-slate-600">{step.description}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default HowWeWork;
