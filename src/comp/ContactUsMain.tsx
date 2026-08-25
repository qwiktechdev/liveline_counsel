import React, { useState } from 'react';
import { collection, doc, serverTimestamp, setDoc } from 'firebase/firestore';
import { database } from '../firebase';
import { getRandomString } from '../Services/GetRandomNumber';
import { SITE } from '../config/site';
import { FaMapMarkerAlt, FaPhone, FaEnvelope, FaClock, FaWhatsapp } from 'react-icons/fa';

interface ContactUsProps {
  hidImage4?: boolean;
}

const ContactUs: React.FC<ContactUsProps> = ({ hidImage4 = false }) => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      const user = {
        id: getRandomString(35, '1234567890qwertyuiopasdfhjklzxcvbnmQWERTYUIOPASDFHJKLZXCVBNM'),
        isRead: false,
        name,
        email,
        phone,
        subject,
        message,
        created: serverTimestamp(),
      };

      const docRef = doc(collection(database, 'contactUs'), user.id);
      await setDoc(docRef, user);
      setSuccess(true);
      setName('');
      setEmail('');
      setPhone('');
      setSubject('');
      setMessage('');
    } catch (error) {
      setSuccess(false);
    } finally {
      setLoading(false);
    }
  };

  const contactDetails = [
    { icon: FaMapMarkerAlt, label: 'Office', value: SITE.address },
    { icon: FaPhone, label: 'Phone', value: SITE.phone, href: `tel:${SITE.phone.replace(/\D/g, '')}` },
    { icon: FaWhatsapp, label: 'WhatsApp', value: SITE.whatsapp, href: `https://wa.me/${SITE.whatsapp.replace(/\D/g, '')}` },
    { icon: FaEnvelope, label: 'Email', value: SITE.email, href: `mailto:${SITE.email}` },
    { icon: FaClock, label: 'Hours', value: 'Mon – Fri: 8:00 AM – 6:00 PM' },
  ];

  return (
    <section className="bg-white py-12 sm:py-16 md:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 md:px-8">
        <div className="mx-auto mb-10 max-w-2xl text-center sm:mb-12">
          <span className="section-label">Book a Consultation</span>
          <h2 className="section-title mt-3">Tell us about your case</h2>
          <p className="mt-4 text-sm text-slate-600 sm:text-base">
            Complete the form below and a member of our team will respond within one business day.
          </p>
        </div>

        <div className={`grid grid-cols-1 items-start gap-8 ${hidImage4 ? '' : 'lg:grid-cols-5 lg:gap-12'}`}>
          {!hidImage4 && (
          <div className="space-y-4 sm:space-y-6 lg:col-span-2">
            {contactDetails.map((item) => {
              const Icon = item.icon;
              return (
                <div key={item.label} className="flex gap-4 rounded-2xl border border-slate-200 p-5">
                  <div className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-xl bg-brand-900 text-white">
                    <Icon />
                  </div>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">{item.label}</p>
                    {item.href ? (
                      <a href={item.href} className="mt-1 block break-words text-brand-900 transition hover:text-brand-700">
                        {item.value}
                      </a>
                    ) : (
                      <p className="mt-1 text-brand-900">{item.value}</p>
                    )}
                  </div>
                </div>
              );
            })}

            <div className="overflow-hidden rounded-2xl border border-slate-200">
              <img
                src="https://images.unsplash.com/photo-1521791136064-7986c2920216?w=800&q=80"
                alt="Lifeline Counsel office"
                className="h-44 w-full object-cover sm:h-48"
              />
            </div>
          </div>
          )}

          <div className={`rounded-2xl border border-slate-200 bg-slate-50 p-5 sm:p-8 ${hidImage4 ? '' : 'lg:col-span-3'}`}>
            <h3 className="font-display text-xl font-semibold text-brand-900 sm:text-2xl">Request a consultation</h3>
            <form onSubmit={handleSubmit} className="mt-6 space-y-4">
              <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                <input type="text" placeholder="Full Name" value={name} onChange={(e) => setName(e.target.value)} className="input-field" required />
                <input type="email" placeholder="Email Address" value={email} onChange={(e) => setEmail(e.target.value)} className="input-field" required />
              </div>

              <input type="tel" placeholder="Phone Number" value={phone} onChange={(e) => setPhone(e.target.value)} className="input-field" />

              <select value={subject} onChange={(e) => setSubject(e.target.value)} className="select-field" required>
                <option value="">Select Practice Area</option>
                <option value="Corporate & Business Law">Corporate & Business Law</option>
                <option value="Family & Estate Law">Family & Estate Law</option>
                <option value="Criminal Defense">Criminal Defense</option>
                <option value="Personal Injury">Personal Injury</option>
                <option value="Real Estate Law">Real Estate Law</option>
                <option value="Immigration Law">Immigration Law</option>
                <option value="General Inquiry">General Inquiry</option>
              </select>

              <textarea placeholder="Briefly describe your legal matter..." value={message} onChange={(e) => setMessage(e.target.value)} className="textarea-field h-32 sm:h-36" required />

              <button type="submit" disabled={loading} className="btn-primary w-full md:w-auto">
                {loading ? 'Sending...' : 'Book Consultation'}
              </button>

              {success && (
                <p className="rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-700">
                  Thank you! Your consultation request has been received. We&apos;ll be in touch shortly.
                </p>
              )}
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactUs;
