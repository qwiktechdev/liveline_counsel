import React from 'react';
import { Link } from 'react-router-dom';
import { FaFacebookF, FaInstagram, FaLinkedinIn, FaWhatsapp } from 'react-icons/fa';
import { NAV_LINKS, SITE } from '../config/site';
import Logo from './Logo';

const Footer: React.FC = () => {
  return (
    <footer className="border-t border-white/10 bg-brand-950 text-slate-300">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:py-16 md:px-8">
        <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-6 sm:p-8 md:p-10">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
            <div className="max-w-md">
              <h2 className="font-display text-2xl font-semibold text-white sm:text-3xl">Legal insights, delivered</h2>
              <p className="mt-2 text-sm text-slate-400 sm:text-base">Subscribe for case updates, legal tips, and firm news.</p>
            </div>
            <div className="flex w-full flex-col gap-3 sm:flex-row lg:max-w-md">
              <input
                type="email"
                placeholder="Enter your email"
                className="input-field !rounded-full !border-white/10 !bg-white/5 !text-white placeholder:!text-slate-500"
              />
              <button type="button" className="btn-accent w-full flex-shrink-0 sm:w-auto">
                Subscribe
              </button>
            </div>
          </div>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4">
          <div className="sm:col-span-2">
            <Logo variant="footer" className="mb-6" />
            <p className="mb-6 max-w-md text-sm leading-relaxed text-slate-400">
              {SITE.description}
            </p>
            <div className="space-y-2 text-sm">
              <p className="font-semibold uppercase tracking-wider text-white">Contact</p>
              <p>{SITE.address}</p>
              <p className="pt-2">
                <a href={`tel:${SITE.phone.replace(/\D/g, '')}`} className="transition hover:text-white">
                  {SITE.phone}
                </a>
              </p>
              <p className="flex items-center gap-2">
                <FaWhatsapp className="flex-shrink-0" />
                <a
                  href={`https://wa.me/${SITE.whatsapp.replace(/\D/g, '')}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition hover:text-white"
                >
                  {SITE.whatsapp}
                </a>
              </p>
              <p>
                <a href={`mailto:${SITE.email}`} className="transition hover:text-white">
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
                  <Link to={link.to} className="transition hover:text-white">
                    {link.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link to="/Contact-us" className="transition hover:text-white">
                  Book Consultation
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-white">Legal</h3>
            <ul className="mb-6 space-y-3 text-sm">
              <li><a href="#" className="transition hover:text-white">Privacy Policy</a></li>
              <li><a href="#" className="transition hover:text-white">Terms of Service</a></li>
              <li><a href="#" className="transition hover:text-white">Disclaimer</a></li>
            </ul>
            <div className="flex gap-3">
              {[FaFacebookF, FaInstagram, FaLinkedinIn].map((Icon, i) => (
                <a
                  key={i}
                  href="#"
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 text-sm transition hover:border-white hover:text-white"
                >
                  <Icon />
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-10 border-t border-white/10 pt-8 text-center text-sm text-slate-500">
          <p>&copy; {new Date().getFullYear()} {SITE.name}. All rights reserved. Attorney advertising.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
