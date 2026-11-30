import React, { useState } from 'react';
import { Check, Mail, MapPin, Clock } from 'lucide-react';

export const ContactPage: React.FC = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [department, setDepartment] = useState('Product Consultation');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !email.includes('@') || !message.trim()) {
      setError('Please complete your name, a valid email address, and your message.');
      return;
    }
    setError('');
    setSent(true);
    setName('');
    setEmail('');
    setMessage('');
  };

  return (
    <div>
      <section className="border-b border-white/10 bg-[#0B0F1A] py-14 text-white">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-semibold tracking-[0.16em] text-[#00A9FF] uppercase">
            Direct Communication
          </p>
          <h1 className="mt-2 font-display text-4xl font-bold sm:text-5xl">
            Contact <span className="praxoriq-text-gradient">Praxoriq</span>
          </h1>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#B3BAC6] sm:text-base">
            Connect with our Berlin concept studio or US logistics desk regarding hardware orders, press kits, or corporate workspace procurement.
          </p>
        </div>
      </section>

      <section className="bg-[#F5F7FA] py-16 text-[#0B0F1A]">
        <div className="mx-auto grid max-w-[1280px] gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="space-y-5 lg:col-span-5">
            {[
              {
                icon: MapPin,
                title: 'Berlin Concept Studio (EU)',
                detail: 'Torstrasse 114, 10119 Berlin, Germany (Illustrative simulation HQ)',
              },
              {
                icon: MapPin,
                title: 'Austin Operations Hub (US)',
                detail: 'Congress Ave Suite 400, Austin, TX 78701, USA',
              },
              {
                icon: Mail,
                title: 'Direct Desks',
                detail: 'support@praxoriq-sim.example · press@praxoriq-sim.example',
              },
              {
                icon: Clock,
                title: 'Response Window',
                detail: 'Monday–Friday · 08:00–20:00 CET / CST',
              },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="flex items-start gap-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-xs"
                >
                  <Icon className="mt-0.5 h-5 w-5 shrink-0 text-[#0077B6]" />
                  <div>
                    <h2 className="font-display text-base font-bold text-[#0B0F1A]">
                      {item.title}
                    </h2>
                    <p className="mt-1 text-sm text-slate-600">{item.detail}</p>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-7 shadow-xs lg:col-span-7">
            {sent ? (
              <div className="flex h-full flex-col items-center justify-center py-10 text-center">
                <div className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-emerald-100 text-emerald-700">
                  <Check className="h-6 w-6" />
                </div>
                <h2 className="mt-4 font-display text-2xl font-bold text-[#0B0F1A]">
                  Message Received
                </h2>
                <p className="mt-2 max-w-md text-sm text-slate-600">
                  Thank you for contacting Praxoriq. Your inquiry has been routed to the {department} desk.
                </p>
                <button
                  type="button"
                  onClick={() => setSent(false)}
                  className="mt-6 rounded-lg border border-slate-300 px-5 py-2.5 text-xs font-semibold text-[#0B0F1A] hover:border-[#00A9FF]"
                >
                  Send Another Message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-4">
                <h2 className="font-display text-2xl font-bold text-[#0B0F1A]">
                  Send a Direct Message
                </h2>

                {error && (
                  <p role="alert" className="rounded-lg border border-rose-200 bg-rose-50 px-4 py-2.5 text-xs font-medium text-rose-700">
                    {error}
                  </p>
                )}

                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label htmlFor="contact-name" className="block text-xs font-semibold text-slate-700">
                      Full Name *
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Elena Weber"
                      className="mt-1.5 h-11 w-full rounded-lg border border-slate-200 bg-[#F5F7FA] px-3.5 text-sm focus:border-[#00A9FF] focus:bg-white focus:outline-none"
                    />
                  </div>
                  <div>
                    <label htmlFor="contact-email" className="block text-xs font-semibold text-slate-700">
                      Email Address *
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="elena@studio.de"
                      className="mt-1.5 h-11 w-full rounded-lg border border-slate-200 bg-[#F5F7FA] px-3.5 text-sm focus:border-[#00A9FF] focus:bg-white focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="contact-dept" className="block text-xs font-semibold text-slate-700">
                    Department
                  </label>
                  <select
                    id="contact-dept"
                    value={department}
                    onChange={(e) => setDepartment(e.target.value)}
                    className="mt-1.5 h-11 w-full rounded-lg border border-slate-200 bg-[#F5F7FA] px-3.5 text-sm focus:border-[#00A9FF] focus:bg-white focus:outline-none"
                  >
                    <option>Product Consultation</option>
                    <option>Order &amp; Logistics Support</option>
                    <option>Corporate &amp; Retail Partnerships</option>
                    <option>Press &amp; Review Units</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="contact-message" className="block text-xs font-semibold text-slate-700">
                    Message *
                  </label>
                  <textarea
                    id="contact-message"
                    rows={4}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="How can our team assist you?"
                    className="mt-1.5 w-full rounded-lg border border-slate-200 bg-[#F5F7FA] p-3.5 text-sm focus:border-[#00A9FF] focus:bg-white focus:outline-none"
                  />
                </div>

                <button
                  type="submit"
                  className="h-12 w-full rounded-xl bg-[#00A9FF] text-sm font-bold text-[#0B0F1A] hover:bg-[#33BCFF]"
                >
                  Send Message
                </button>
              </form>
            )}
          </div>
        </div>
      </section>
    </div>
  );
};
