import React from 'react';
import { Link } from 'react-router-dom';
import { FaFacebookF, FaInstagram, FaLinkedinIn } from 'react-icons/fa';
import { NAV_LINKS, SITE } from '../config/site';

const Footer: React.FC = () => {
  return (
    <footer className="border-t border-white/10 bg-brand-950 text-slate-300">
      <div className="mx-auto max-w-7xl px-4 py-16 md:px-8">
        <div className="rounded-none border border-white/10 bg-white/[0.03] p-8 md:p-10">
          <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
            <div>
              <h2 className="font-display text-3xl font-semibold text-white">Legal insights, delivered</h2>
              <p className="mt-2 text-slate-400">Subscribe for case updates, legal tips, and firm news.</p>
            </div>
            <div className="flex w-full max-w-md gap-3">
              <input
                type="email"
                placeholder="Enter your email"
                className="input-field !rounded-none !border-white/10 !bg-white/5 !text-white placeholder:!text-slate-500"
              />
              <button type="button" className="btn-accent flex-shrink-0 !text-xs">
                Subscribe
              </button>
            </div>
          </div>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-10 md:grid-cols-4">
          <div className="md:col-span-2">
            <img src={SITE.logo} alt={SITE.name} className="mb-6 h-12 brightness-0 invert" />
            <p className="mb-6 max-w-md text-sm leading-relaxed text-slate-400">
              {SITE.description}
            </p>
            <div className="space-y-2 text-sm">
              <p className="font-semibold uppercase tracking-wider text-white">Contact</p>
              <p>{SITE.address}</p>
              <p className="pt-2">
                <a href={`tel:${SITE.phone.replace(/\D/g, '')}`} className="transition hover:text-accent-400">
                  {SITE.phone}
                </a>
              </p>
              <p>
                <a href={`mailto:${SITE.email}`} className="transition hover:text-accent-400">
                  {SITE.email}
                </a>
              </p>
            </div>
          </div>

          <div>
            <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-white">Navigation</h3>
            <ul className="space-y-3 text-sm">
              {NAV_LINKS.map((link) => (
                <li key={link.to}>
                  <Link to={link.to} className="transition hover:text-accent-400">
                    {link.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link to="/Contact-us" className="transition hover:text-accent-400">
                  Book Consultation
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-white">Legal</h3>
            <ul className="mb-6 space-y-3 text-sm">
              <li><a href="#" className="transition hover:text-accent-400">Privacy Policy</a></li>
              <li><a href="#" className="transition hover:text-accent-400">Terms of Service</a></li>
              <li><a href="#" className="transition hover:text-accent-400">Disclaimer</a></li>
            </ul>
            <div className="flex gap-3">
              {[FaFacebookF, FaInstagram, FaLinkedinIn].map((Icon, i) => (
                <a
                  key={i}
                  href="#"
                  className="flex h-10 w-10 items-center justify-center rounded-none border border-white/10 text-sm transition hover:border-accent-400 hover:text-accent-400"
                >
                  <Icon />
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-12 border-t border-white/10 pt-8 text-center text-sm text-slate-500">
          <p>&copy; {new Date().getFullYear()} {SITE.name}. All rights reserved. Attorney advertising.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
