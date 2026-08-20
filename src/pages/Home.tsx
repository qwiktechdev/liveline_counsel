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
    <div>
      <Navbar />
      <Banner />
      <ServiceSection />
      <OurService />

      <section className="bg-white py-20 md:py-28">
        <div className="mx-auto max-w-7xl px-4 md:px-8">
          <div className="mb-14 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div>
              <span className="section-label">Legal Insights</span>
              <h2 className="section-title mt-3">Latest from our firm</h2>
            </div>
            <Link to="/insights" className="text-sm font-semibold uppercase tracking-wider text-brand-900 transition hover:text-accent-500">
              View all insights →
            </Link>
          </div>

          <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
            {INSIGHTS.map((article) => (
              <article key={article.slug} className="group border border-slate-200 bg-white transition hover:border-accent-400/30 hover:shadow-soft">
                <div className="h-48 overflow-hidden">
                  <img
                    src={article.image}
                    alt={article.title}
                    className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="p-6">
                  <div className="mb-3 flex items-center gap-3 text-xs uppercase tracking-wider text-slate-500">
                    <span className="text-accent-500">{article.category}</span>
                    <span>·</span>
                    <span>{article.readTime}</span>
                  </div>
                  <h3 className="font-display text-xl font-semibold text-brand-900">{article.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">{article.excerpt}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <TestimonialsSection />

      <section className="relative overflow-hidden bg-brand-900 py-20 md:py-24">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_50%,rgba(201,169,98,0.15),transparent_60%)]" />
        <div className="relative mx-auto max-w-4xl px-4 text-center md:px-8">
          <span className="section-label">Ready to get started?</span>
          <h2 className="section-title mt-3 text-white">Your first consultation is one click away</h2>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-slate-300">
            Tell us about your situation. We&apos;ll review your case and outline the best path forward — confidentially and at no obligation.
          </p>
          <Link to="/Contact-us" className="btn-accent mt-8 !px-10">
            Book Consultation
          </Link>
        </div>
      </section>

      <Footer />
    </div>
  );
}

export default Home;
