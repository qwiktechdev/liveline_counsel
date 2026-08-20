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
    <section className="relative flex min-h-[45vh] items-end overflow-hidden">
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: `url('${image}')` }}
      />
      <div className="absolute inset-0 bg-hero-gradient" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_80%_20%,rgba(201,169,98,0.15),transparent_45%)]" />

      <div className="relative z-10 mx-auto w-full max-w-7xl px-4 pb-16 pt-32 md:px-8">
        {breadcrumb && (
          <p className="mb-4 text-sm text-slate-300">
            <Link to="/" className="transition hover:text-white">
              Home
            </Link>
            <span className="mx-2 text-slate-500">/</span>
            <span className="font-medium text-accent-400">{breadcrumb}</span>
          </p>
        )}
        <h1 className="font-display text-4xl font-bold tracking-tight text-white md:text-6xl">{title}</h1>
        {subtitle && <p className="mt-4 max-w-2xl text-lg text-slate-300">{subtitle}</p>}
      </div>
    </section>
  );
};

export default PageHero;
