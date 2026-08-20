import React, { useState } from 'react';
import { AiOutlineClose } from 'react-icons/ai';
import { BiMenuAltRight } from 'react-icons/bi';
import { Link, useLocation } from 'react-router-dom';
import { NAV_LINKS, SITE } from '../config/site';

export default function Navbar() {
  const [click, setClick] = useState(false);
  const location = useLocation();
  const closeMobileMenu = () => setClick(false);

  const isActive = (path: string) => location.pathname === path;

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-brand-950/95 backdrop-blur-lg">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 md:px-8">
        <Link to="/" className="flex-shrink-0" onClick={closeMobileMenu}>
          <img src={SITE.logo} alt={SITE.name} className="h-10 brightness-0 invert md:h-12" />
        </Link>

        <button
          type="button"
          className="rounded-lg p-2 text-white transition hover:bg-white/10 md:hidden"
          onClick={() => setClick(!click)}
          aria-label="Toggle menu"
        >
          {click ? <AiOutlineClose size={24} /> : <BiMenuAltRight size={28} />}
        </button>

        <ul className="hidden items-center gap-1 lg:flex">
          {NAV_LINKS.map((link) => (
            <li key={link.to}>
              <Link
                to={link.to}
                className={`px-4 py-2 text-sm font-medium uppercase tracking-wide transition ${
                  isActive(link.to)
                    ? 'text-accent-400'
                    : 'text-slate-300 hover:text-white'
                }`}
              >
                {link.label}
              </Link>
            </li>
          ))}
          <li>
            <Link to="/Contact-us" className="btn-accent ml-3 !py-2.5 !text-xs">
              Book Consultation
            </Link>
          </li>
        </ul>
      </nav>

      {click && (
        <div className="border-t border-white/10 bg-brand-950 px-4 py-4 lg:hidden">
          <ul className="flex flex-col gap-1">
            {NAV_LINKS.map((link) => (
              <li key={link.to}>
                <Link
                  to={link.to}
                  onClick={closeMobileMenu}
                  className={`block px-4 py-3 text-sm font-medium uppercase tracking-wide ${
                    isActive(link.to)
                      ? 'text-accent-400'
                      : 'text-slate-300 hover:text-white'
                  }`}
                >
                  {link.label}
                </Link>
              </li>
            ))}
            <li className="pt-3">
              <Link to="/Contact-us" onClick={closeMobileMenu} className="btn-accent w-full !text-xs">
                Book Consultation
              </Link>
            </li>
          </ul>
        </div>
      )}
    </header>
  );
}
