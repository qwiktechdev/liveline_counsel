import React from 'react';
import { Link } from 'react-router-dom';

interface PageHeroProps {
  title: string;
  subtitle?: string;
  breadcrumb?: string;
  image?: string;
}

const PageHero: React.FC<PageHeroProps> = ({
  title,
  subtitle,
  breadcrumb,
  image = 'https://images.unsplash.com/photo-1589829545856-d10d557cf95f?w=1600&q=80',
}) => {
  return (
    <section className="relative flex min-h-[38vh] items-end overflow-hidden sm:min-h-[45vh]">
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: `url('${image}')` }}
      />
      <div className="absolute inset-0 bg-hero-gradient" />

      <div className="relative z-10 mx-auto w-full max-w-7xl px-4 pb-12 pt-24 sm:px-6 sm:pb-16 sm:pt-28 md:px-8">
        {breadcrumb && (
          <p className="mb-3 text-sm text-slate-300 sm:mb-4">
            <Link to="/" className="transition hover:text-white">
              Home
            </Link>
            <span className="mx-2 text-slate-500">/</span>
            <span className="font-medium text-white">{breadcrumb}</span>
          </p>
        )}
        <h1 className="section-title-light max-w-4xl">{title}</h1>
        {subtitle && <p className="mt-3 max-w-2xl text-base text-slate-300 sm:mt-4 sm:text-lg">{subtitle}</p>}
      </div>
    </section>
  );
};

export default PageHero;
