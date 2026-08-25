import React from 'react';
import Navbar from '../comp/Navbar';
import Footer from '../comp/Footer';
import Banner from '../comp/Banner';
import ServiceSection from '../comp/ServiceSection';
import OurService from '../comp/OurServiceSection';
import TestimonialsSection from '../comp/Testimony';
import { Link } from 'react-router-dom';

function Home() {
  return (
    <div className="overflow-x-hidden">
      <Navbar />
      <Banner />
      <ServiceSection />
      <OurService />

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
