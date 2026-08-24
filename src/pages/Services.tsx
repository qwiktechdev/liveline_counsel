import React from 'react';
import Navbar from '../comp/Navbar';
import Footer from '../comp/Footer';
import PageHero from '../comp/PageHero';
import { PRACTICE_AREAS } from '../config/site';
import { Link } from 'react-router-dom';

function Services() {
  return (
    <div className="overflow-x-hidden">
      <Navbar />
      <PageHero
        title="Our Legal Services"
        subtitle="Strategic counsel across every major area of law, tailored to protect your rights and interests."
        breadcrumb="Services"
        image="https://images.unsplash.com/photo-1450101499163-c8848c66ca85?w=1600&q=80"
      />

      <section className="bg-white py-16 sm:py-20 md:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 md:px-8">
          <div className="grid grid-cols-1 gap-6 sm:gap-8 md:grid-cols-2">
            {PRACTICE_AREAS.map((area, index) => (
              <article
                key={area.title}
                className="group grid grid-cols-1 overflow-hidden rounded-2xl border border-slate-200 sm:grid-cols-5"
              >
                <div className="relative h-48 overflow-hidden sm:col-span-2 sm:h-auto sm:min-h-[220px]">
                  <img
                    src={area.image}
                    alt={area.title}
                    className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                  />
                  <span className="absolute left-4 top-4 rounded-full bg-brand-900 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-white">
                    0{index + 1}
                  </span>
                </div>
                <div className="flex flex-col justify-center p-5 sm:col-span-3 sm:p-8">
                  <h3 className="font-display text-xl font-semibold text-brand-900 sm:text-2xl">{area.title}</h3>
                  <p className="mt-3 leading-relaxed text-slate-600">{area.description}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="border-t border-slate-200 bg-brand-900 py-16 text-center sm:py-20 md:py-24">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 md:px-8">
          <span className="section-label-light">Need legal guidance?</span>
          <h2 className="section-title-light mt-3">Let&apos;s discuss your case</h2>
          <p className="mt-4 text-sm text-slate-300 sm:text-base">
            Every situation is unique. Schedule a confidential consultation and we&apos;ll help you understand your options.
          </p>
          <Link to="/Contact-us" className="btn-accent mt-8 inline-flex w-full sm:w-auto">
            Book Consultation
          </Link>
        </div>
      </section>

      <Footer />
    </div>
  );
}

export default Services;
