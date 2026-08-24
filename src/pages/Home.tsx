import React from 'react';
import Navbar from '../comp/Navbar';
import Footer from '../comp/Footer';
import Banner from '../comp/Banner';
import ServiceSection from '../comp/ServiceSection';
import OurService from '../comp/OurServiceSection';
import TestimonialsSection from '../comp/Testimony';
import { Link } from 'react-router-dom';
import { INSIGHTS } from '../config/site';

function Home() {
  return (
    <div className="overflow-x-hidden">
      <Navbar />
      <Banner />
      <ServiceSection />
      <OurService />

      <section className="bg-white py-16 sm:py-20 md:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 md:px-8">
          <div className="mb-10 flex flex-col gap-4 sm:mb-14 md:flex-row md:items-end md:justify-between">
            <div>
              <span className="section-label">Legal Insights</span>
              <h2 className="section-title mt-3">Latest from our firm</h2>
            </div>
            <Link to="/insights" className="text-sm font-semibold text-brand-700 transition hover:text-brand-900">
              View all insights →
            </Link>
          </div>

          <div className="grid grid-cols-1 gap-6 sm:gap-8 md:grid-cols-2 lg:grid-cols-3">
            {INSIGHTS.map((article) => (
              <article key={article.slug} className="group overflow-hidden rounded-2xl border border-slate-200 bg-white transition hover:border-brand-300 hover:shadow-soft">
                <div className="h-44 overflow-hidden sm:h-48">
                  <img
                    src={article.image}
                    alt={article.title}
                    className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="p-5 sm:p-6">
                  <div className="mb-3 flex flex-wrap items-center gap-2 text-xs uppercase tracking-wider text-slate-500">
                    <span className="text-brand-600">{article.category}</span>
                    <span>·</span>
                    <span>{article.readTime}</span>
                  </div>
                  <h3 className="font-display text-xl font-semibold text-brand-900 sm:text-2xl">{article.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">{article.excerpt}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <TestimonialsSection />

      <section className="relative overflow-hidden bg-brand-900 py-16 sm:py-20 md:py-24">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_50%,rgba(148,163,184,0.12),transparent_60%)]" />
        <div className="relative mx-auto max-w-4xl px-4 text-center sm:px-6 md:px-8">
          <span className="section-label-light">Ready to get started?</span>
          <h2 className="section-title-light mt-3">Your first consultation is one click away</h2>
          <p className="mx-auto mt-4 max-w-2xl text-base text-slate-300 sm:text-lg">
            Tell us about your situation. We&apos;ll review your case and outline the best path forward, confidentially and at no obligation.
          </p>
          <Link to="/Contact-us" className="btn-accent mt-8 inline-flex w-full sm:w-auto sm:!px-10">
            Book Consultation
          </Link>
        </div>
      </section>

      <Footer />
    </div>
  );
}

export default Home;
