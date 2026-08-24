import React from 'react';
import { Link } from 'react-router-dom';
import { TESTIMONIALS } from '../config/site';

const TestimonialItem: React.FC<(typeof TESTIMONIALS)[0]> = ({ name, title, review }) => (
  <div className="rounded-2xl border border-slate-200 bg-white p-6 transition hover:border-brand-300 hover:shadow-soft sm:p-8">
    <div className="mb-4 flex items-center gap-1 text-brand-400">
      {[...Array(5)].map((_, i) => (
        <svg key={i} className="h-4 w-4 fill-current" viewBox="0 0 20 20">
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
        </svg>
      ))}
    </div>
    <p className="leading-relaxed text-slate-600">&ldquo;{review}&rdquo;</p>
    <div className="mt-6 border-t border-slate-100 pt-4">
      <p className="font-semibold text-brand-900">{name}</p>
      <p className="text-sm text-slate-500">{title}</p>
    </div>
  </div>
);

const TestimonialsSection: React.FC = () => {
  return (
    <section className="bg-slate-50 py-16 sm:py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 md:px-8">
        <div className="mb-10 flex flex-col gap-4 sm:mb-14 md:flex-row md:items-end md:justify-between">
          <div>
            <span className="section-label">Client Testimonials</span>
            <h2 className="section-title mt-3">What our clients say</h2>
          </div>
          <div className="flex items-center gap-3 text-sm font-medium text-slate-500">
            <span className="h-px w-10 bg-brand-400" />
            Real stories. Real results.
          </div>
        </div>

        <div className="grid grid-cols-1 gap-5 sm:gap-6 md:grid-cols-2 lg:grid-cols-3">
          {TESTIMONIALS.map((testimonial) => (
            <TestimonialItem key={testimonial.name} {...testimonial} />
          ))}
        </div>

        <div className="mt-16 grid grid-cols-1 items-center gap-8 sm:mt-20 sm:gap-12 lg:grid-cols-2">
          <div className="overflow-hidden rounded-2xl border border-slate-200 shadow-card">
            <img
              src="https://images.unsplash.com/photo-1521791136064-7986c2920216?w=900&q=80"
              alt="Lifeline Counsel attorneys"
              className="h-56 w-full object-cover sm:h-72 lg:h-full"
            />
          </div>
          <div>
            <span className="section-label">Our Commitment</span>
            <h2 className="section-title mt-3">When you need a lifeline, we answer</h2>
            <p className="mt-4 leading-relaxed text-slate-600 sm:mt-6">
              Legal challenges can feel overwhelming. At Lifeline Counsel, we make the process clear,
              strategic, and human. From your first consultation to final resolution, our attorneys
              provide honest counsel, transparent communication, and tireless representation.
            </p>
            <Link to="/Contact-us" className="btn-primary mt-6 w-full sm:mt-8 sm:w-auto">
              Book Consultation
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;
