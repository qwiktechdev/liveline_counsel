import React from 'react';
import Navbar from '../comp/Navbar';
import Footer from '../comp/Footer';
import PageHero from '../comp/PageHero';
import { INSIGHTS } from '../config/site';
import { Link } from 'react-router-dom';

function Insights() {
  return (
    <div className="overflow-x-hidden">
      <Navbar />
      <PageHero
        title="Legal Insights"
        subtitle="Expert perspectives, case updates, and practical guidance from the Lifeline Counsel team."
        breadcrumb="Insights"
        image="https://images.unsplash.com/photo-1505664194772-6be7ac7a2c77?w=1600&q=80"
      />

      <section className="bg-white py-16 sm:py-20 md:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 md:px-8">
          <div className="grid grid-cols-1 gap-6 sm:gap-8 md:grid-cols-2 lg:grid-cols-3">
            {INSIGHTS.map((article) => (
              <article
                key={article.slug}
                className="group overflow-hidden rounded-2xl border border-slate-200 bg-white transition hover:border-brand-300 hover:shadow-soft"
              >
                <div className="h-44 overflow-hidden sm:h-52">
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
                    <span>{article.date}</span>
                    <span>·</span>
                    <span>{article.readTime}</span>
                  </div>
                  <h2 className="font-display text-xl font-semibold text-brand-900 sm:text-2xl">{article.title}</h2>
                  <p className="mt-3 leading-relaxed text-slate-600">{article.excerpt}</p>
                  <button
                    type="button"
                    className="mt-5 text-sm font-semibold text-brand-700 transition hover:text-brand-900"
                  >
                    Read Article →
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="border-t border-slate-200 bg-slate-50 py-16 sm:py-20 md:py-24">
        <div className="mx-auto max-w-3xl px-4 text-center sm:px-6 md:px-8">
          <span className="section-label">Have a legal question?</span>
          <h2 className="section-title mt-3">Speak with an attorney today</h2>
          <p className="mt-4 text-sm text-slate-600 sm:text-base">
            Articles are for general information only. For advice about your specific situation, book a consultation.
          </p>
          <Link to="/Contact-us" className="btn-primary mt-8 inline-flex w-full sm:w-auto">
            Book Consultation
          </Link>
        </div>
      </section>

      <Footer />
    </div>
  );
}

export default Insights;
