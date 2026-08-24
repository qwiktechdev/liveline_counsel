import React, { useState, useEffect } from 'react';
import moment from 'moment';
import { getContact } from '../Services/GetUser.service';

interface ContactMessage {
  id: string;
  name: string;
  email: string;
  phone?: string;
  subject: string;
  message: string;
  created: Date | string;
}

const ContactusLog: React.FC = () => {
  const [contact, setContact] = useState<ContactMessage[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const getUsers = async () => {
    setLoading(true);
    setError('');
    try {
      getContact('', (res: ContactMessage[]) => {
        setContact(res || []);
        setLoading(false);
      });
    } catch (err) {
      setError('Unable to load messages. Please try again.');
      setLoading(false);
    }
  };

  useEffect(() => {
    getUsers();
  }, []);

  return (
    <div className="rounded-2xl border border-slate-200 bg-white shadow-soft">
      <div className="flex flex-col gap-3 border-b border-slate-200 px-4 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-6">
        <div>
          <h3 className="font-display text-xl font-semibold text-brand-900">Contact Messages</h3>
          <p className="text-sm text-slate-500">Consultation requests from the website</p>
        </div>
        <button type="button" onClick={getUsers} className="btn-secondary !py-2 !text-sm">
          Refresh
        </button>
      </div>

      {loading && (
        <div className="px-6 py-12 text-center text-slate-500">Loading messages...</div>
      )}

      {error && (
        <div className="mx-4 my-4 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700 sm:mx-6">
          {error}
        </div>
      )}

      {!loading && !error && contact.length === 0 && (
        <div className="px-6 py-12 text-center text-slate-400">No messages yet</div>
      )}

      {!loading && contact.length > 0 && (
        <>
          <div className="hidden overflow-x-auto md:block">
            <table className="data-table">
              <thead>
                <tr>
                  <th>#</th>
                  <th>Date</th>
                  <th>Name</th>
                  <th>Email</th>
                  <th>Phone</th>
                  <th>Practice Area</th>
                  <th>Message</th>
                </tr>
              </thead>
              <tbody>
                {contact.map((user, id) => (
                  <tr key={user.id}>
                    <td>{id + 1}</td>
                    <td className="whitespace-nowrap">{moment(user.created).format('MMM D, YYYY h:mm A')}</td>
                    <td className="font-medium">{user.name}</td>
                    <td>{user.email}</td>
                    <td>{user.phone || 'N/A'}</td>
                    <td>{user.subject}</td>
                    <td className="max-w-xs">{user.message}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="space-y-4 p-4 md:hidden">
            {contact.map((user, id) => (
              <article key={user.id} className="rounded-2xl border border-slate-200 p-4">
                <div className="mb-3 flex items-start justify-between gap-3">
                  <div>
                    <p className="font-semibold text-brand-900">{user.name}</p>
                    <p className="text-xs text-slate-500">{moment(user.created).format('MMM D, YYYY h:mm A')}</p>
                  </div>
                  <span className="rounded-full bg-brand-100 px-2.5 py-1 text-xs font-medium text-brand-700">
                    #{id + 1}
                  </span>
                </div>
                <div className="space-y-2 text-sm text-slate-600">
                  <p><span className="font-medium text-brand-900">Email:</span> {user.email}</p>
                  <p><span className="font-medium text-brand-900">Phone:</span> {user.phone || 'N/A'}</p>
                  <p><span className="font-medium text-brand-900">Practice Area:</span> {user.subject}</p>
                  <p><span className="font-medium text-brand-900">Message:</span> {user.message}</p>
                </div>
              </article>
            ))}
          </div>
        </>
      )}
    </div>
  );
};

export default ContactusLog;
