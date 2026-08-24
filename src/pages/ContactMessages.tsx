import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import Navbar from '../comp/Navbar';
import Footer from '../comp/Footer';
import ContactusLog from '../comp/ContactusLog';
import {
  authenticateContactAdmin,
  isContactAdminAuthenticated,
  logoutContactAdmin,
} from '../config/admin';

function ContactMessages() {
  const [authenticated, setAuthenticated] = useState(isContactAdminAuthenticated());
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (authenticateContactAdmin(password)) {
      setAuthenticated(true);
      setError('');
      setPassword('');
      return;
    }
    setError('Incorrect password. Please try again.');
  };

  const handleLogout = () => {
    logoutContactAdmin();
    setAuthenticated(false);
  };

  return (
    <div className="min-h-screen overflow-x-hidden bg-slate-50">
      <Navbar />

      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 md:py-16 md:px-8">
        {!authenticated ? (
          <div className="mx-auto max-w-md">
            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-soft sm:p-8">
              <span className="section-label">Staff Access</span>
              <h1 className="section-title mt-3 text-3xl sm:text-4xl">Contact Inbox</h1>
              <p className="mt-3 text-sm text-slate-600 sm:text-base">
                Enter the team password to view consultation requests submitted through the website.
              </p>

              <form onSubmit={handleLogin} className="mt-6 space-y-4">
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter password"
                  className="input-field"
                  required
                />

                {error && (
                  <p className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
                    {error}
                  </p>
                )}

                <button type="submit" className="btn-primary w-full">
                  View Messages
                </button>
              </form>

              <p className="mt-6 text-center text-sm text-slate-500">
                <Link to="/" className="font-medium text-brand-700 hover:text-brand-900">
                  Back to website
                </Link>
              </p>
            </div>
          </div>
        ) : (
          <div>
            <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <span className="section-label">Admin</span>
                <h1 className="section-title mt-3 text-3xl sm:text-4xl">Contact Inbox</h1>
                <p className="mt-2 text-sm text-slate-600">Private view of all contact form submissions.</p>
              </div>
              <button type="button" onClick={handleLogout} className="btn-secondary w-full sm:w-auto">
                Log Out
              </button>
            </div>

            <ContactusLog />
          </div>
        )}
      </section>

      <Footer />
    </div>
  );
}

export default ContactMessages;
