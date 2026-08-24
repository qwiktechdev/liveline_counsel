import React, { useState } from 'react';
import { AiOutlineClose } from 'react-icons/ai';
import { BiMenuAltRight } from 'react-icons/bi';
import { Link, useLocation } from 'react-router-dom';
import { NAV_LINKS } from '../config/site';
import Logo from './Logo';

export default function Navbar() {
  const [click, setClick] = useState(false);
  const location = useLocation();
  const closeMobileMenu = () => setClick(false);

  const isActive = (path: string) => location.pathname === path;

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-brand-950/95 backdrop-blur-lg">
      <nav className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-3 sm:px-6 md:px-8">
        <Link to="/" className="min-w-0 flex-shrink" onClick={closeMobileMenu}>
          <Logo />
        </Link>

        <button
          type="button"
          className="flex-shrink-0 rounded-full p-2.5 text-white transition hover:bg-white/10 lg:hidden"
          onClick={() => setClick(!click)}
          aria-label="Toggle menu"
          aria-expanded={click}
        >
          {click ? <AiOutlineClose size={22} /> : <BiMenuAltRight size={26} />}
        </button>

        <ul className="hidden items-center gap-1 lg:flex">
          {NAV_LINKS.map((link) => (
            <li key={link.to}>
              <Link
                to={link.to}
                className={`rounded-full px-4 py-2 text-sm font-medium transition ${
                  isActive(link.to)
                    ? 'bg-white/10 text-white'
                    : 'text-slate-300 hover:bg-white/5 hover:text-white'
                }`}
              >
                {link.label}
              </Link>
            </li>
          ))}
          <li>
            <Link to="/Contact-us" className="btn-accent ml-2 !px-5 !py-2.5 !text-sm">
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
                  className={`block rounded-xl px-4 py-3 text-sm font-medium ${
                    isActive(link.to)
                      ? 'bg-white/10 text-white'
                      : 'text-slate-300 hover:bg-white/5 hover:text-white'
                  }`}
                >
                  {link.label}
                </Link>
              </li>
            ))}
            <li className="pt-3">
              <Link to="/Contact-us" onClick={closeMobileMenu} className="btn-accent w-full">
                Book Consultation
              </Link>
            </li>
          </ul>
        </div>
      )}
    </header>
  );
}
