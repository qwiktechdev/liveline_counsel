import React from 'react';
import { FaBalanceScale, FaGavel, FaShieldAlt, FaUsers } from 'react-icons/fa';
import { Link } from 'react-router-dom';

const features = [
  {
    icon: FaGavel,
    title: 'Trial-Ready Advocacy',
    description: 'Seasoned litigators prepared to fight for your rights in negotiation rooms and courtrooms alike.',
  },
  {
    icon: FaBalanceScale,
    title: 'Ethical Practice',
    description: 'We uphold the highest standards of legal ethics, transparency, and professional integrity.',
  },
  {
    icon: FaShieldAlt,
    title: 'Client Protection',
    description: 'Your interests come first. We shield you from risk and guide you through complex legal terrain.',
  },
  {
    icon: FaUsers,
    title: 'Personal Attention',
    description: 'Every client receives dedicated counsel from attorneys who know your case inside and out.',
  },
];

const ServiceSection: React.FC = () => {
  return (
    <section className="bg-white py-16 sm:py-20 md:py-28">
      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-10 px-4 sm:gap-16 sm:px-6 md:px-8 lg:grid-cols-2">
        <div>
          <span className="section-label">Why Lifeline Counsel</span>
          <h2 className="section-title mt-3">A firm built on trust, results, and relentless advocacy</h2>
          <p className="mt-4 text-base leading-relaxed text-slate-600 sm:mt-6 sm:text-lg">
            For over two decades, Lifeline Counsel has stood beside individuals, families, and businesses
            facing their most critical legal challenges. We combine deep legal expertise with a human
            approach, because every case carries real stakes.
          </p>
          <Link to="/Contact-us" className="btn-primary mt-6 w-full sm:mt-8 sm:w-auto">
            Schedule a Consultation
            <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <line x1="5" y1="12" x2="19" y2="12" />
              <polyline points="12 5 19 12 12 19" />
            </svg>
          </Link>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-6">
          {features.map((feature) => {
            const Icon = feature.icon;
            return (
              <div
                key={feature.title}
                className="group rounded-2xl border border-slate-200 bg-slate-50/50 p-5 transition hover:border-brand-300 hover:bg-white hover:shadow-soft sm:p-6"
              >
                <div className="mb-4 inline-flex rounded-xl bg-brand-900 p-3 text-white transition group-hover:bg-brand-800">
                  <Icon className="text-xl" />
                </div>
                <h3 className="font-semibold text-brand-900">{feature.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">{feature.description}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default ServiceSection;
