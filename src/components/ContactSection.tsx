import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { useContent } from '../context/ContentContext.tsx';
import { Phone, Mail, MapPin, Clock, CheckCircle2 } from 'lucide-react';
import { FadeUp, SPA_EASE } from './MotionPrimitives.tsx';
import { WhatsAppIcon } from './WhatsAppIcon.tsx';
import { buildWhatsAppUrl, divertToWhatsApp } from '../utils/whatsapp.ts';

interface ContactSectionProps {
  onNavigateHome: () => void;
}

export const ContactSection: React.FC<ContactSectionProps> = ({ onNavigateHome }) => {
  const { content, saveBooking } = useContent();
  const { contact, services } = content;

  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [date, setDate] = useState('');
  const [service, setService] = useState(services[0]?.title || 'Full Body Massage');
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(false);
  const [successData, setSuccessData] = useState<any>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !phone || !date) return;

    setLoading(true);
    const fallbackId = 'RMS-' + Math.floor(100000 + Math.random() * 900000);
    const fallbackWhatsappUrl = buildWhatsAppUrl(
      contact,
      `Hello ${contact.name || 'Royal Arena Massage Center'}! I would like to book an appointment:\n` +
        `• Booking ID: ${fallbackId}\n` +
        `• Name: ${name}\n` +
        `• Phone: ${phone}\n` +
        `• Treatment: ${service}\n` +
        `• Preferred Date: ${date}\n` +
        (message ? `• Notes: ${message}\n` : '') +
        `Please confirm my slot. Thank you!`
    );

    try {
      const res = await fetch('/api/book', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name,
          phone,
          email,
          service,
          date,
          message,
        }),
      });
      const contentType = res.headers.get('content-type') || '';
      if (res.ok && contentType.includes('application/json')) {
        const data = await res.json();
        if (data.success) {
          saveBooking(
            data.booking || {
              id: data.bookingId,
              name,
              phone,
              email,
              service,
              date,
              message,
              status: 'Pending',
              createdAt: new Date().toISOString(),
            }
          );
          const targetUrl = data.whatsappUrl || fallbackWhatsappUrl;
          setSuccessData({ ...data, whatsappUrl: targetUrl });
          divertToWhatsApp(targetUrl);
          return;
        }
      }
    } catch {
      // Pure Vite client fallback below
    } finally {
      setLoading(false);
    }

    const localBooking = {
      id: fallbackId,
      name,
      phone,
      email,
      service,
      date,
      message,
      status: 'Pending',
      createdAt: new Date().toISOString(),
    };
    saveBooking(localBooking);
    setSuccessData({
      success: true,
      bookingId: fallbackId,
      whatsappUrl: fallbackWhatsappUrl,
    });
    divertToWhatsApp(fallbackWhatsappUrl);
  };

  return (
    <div className="pt-20 pb-24 bg-[#faf4ec] text-[#2f2e2e]">
      {/* Header Banner */}
      <div className="relative bg-[#494848] text-white py-20 px-4 sm:px-6 lg:px-8 text-center overflow-hidden">
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: SPA_EASE }}
          className="relative z-10 max-w-4xl mx-auto"
        >
          <span className="text-xs uppercase tracking-[0.26em] text-[#eccea8] font-medium block mb-3">
            DHA Phase 6 · Karachi
          </span>
          <h1 className="text-4xl sm:text-5xl font-display font-normal text-[#faf4ec] mb-4">
            Contact &amp; Reservations
          </h1>
          <div className="flex items-center justify-center gap-2 text-xs text-white/75 font-light">
            <button
              onClick={onNavigateHome}
              className="hover:text-[#eccea8] transition-colors cursor-pointer"
            >
              Home
            </button>
            <span aria-hidden="true" className="text-white/35">·</span>
            <span className="text-[#eccea8]">Contact</span>
          </div>
        </motion.div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-16">
        <FadeUp className="text-center max-w-3xl mx-auto mb-14">
          <div className="flex items-center justify-center gap-3 mb-3">
            <span className="h-[1px] w-7 bg-[#a98585]" aria-hidden="true" />
            <span className="text-xs uppercase tracking-[0.24em] text-[#7a5656] font-semibold">
              Private Concierge
            </span>
            <span className="h-[1px] w-7 bg-[#a98585]" aria-hidden="true" />
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-display font-normal text-[#494848] mb-3">
            Get In Touch With Us
          </h2>
          <p className="text-sm sm:text-base text-[#655f5e] font-light leading-relaxed">
            Have questions about our massage treatments or want to reserve a private suite? Reach out to {contact.name} and our reception team will assist you.
          </p>
        </FadeUp>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          {/* Contact Info Cards */}
          <FadeUp className="lg:col-span-5 space-y-4">
            <h3 className="text-2xl font-display font-medium text-[#494848] mb-5">
              Sanctuary Details
            </h3>

            {[
              {
                icon: Phone,
                label: 'Phone & WhatsApp',
                value: contact.displayPhone,
                href: `tel:${contact.phone}`,
              },
              {
                icon: Mail,
                label: 'Email',
                value: contact.email,
                href: `mailto:${contact.email}`,
              },
              {
                icon: MapPin,
                label: 'Address',
                value: contact.address,
              },
              {
                icon: Clock,
                label: 'Working Hours',
                value: contact.workingHours,
              },
            ].map((item, idx) => {
              const Icon = item.icon;
              return (
                <motion.div
                  key={idx}
                  whileHover={{ x: 4 }}
                  transition={{ duration: 0.2 }}
                  className="p-5 rounded-2xl border border-[#e4ceb2] bg-white flex items-center gap-4"
                >
                  <div className="w-12 h-12 rounded-xl bg-[#494848] text-[#eccea8] flex items-center justify-center shrink-0">
                    <Icon className="w-5 h-5" />
                  </div>
                  <div className="overflow-hidden">
                    <span className="text-[11px] font-semibold text-[#7a5656] uppercase tracking-wider block">
                      {item.label}
                    </span>
                    {item.href ? (
                      <a
                        href={item.href}
                        className="text-sm sm:text-base font-medium text-[#494848] hover:text-[#7a5656] transition-colors truncate block tabular-nums"
                      >
                        {item.value}
                      </a>
                    ) : (
                      <span className="text-sm font-medium text-[#494848] block">
                        {item.value}
                      </span>
                    )}
                  </div>
                </motion.div>
              );
            })}

            <div className="p-5 rounded-2xl border border-[#e4ceb2] bg-white flex items-center justify-between gap-4">
              <span className="text-[11px] font-semibold text-[#7a5656] uppercase tracking-wider">
                Social &amp; Messaging
              </span>
              <div className="flex items-center gap-3 text-xs font-medium text-[#494848]">
                <a
                  href={contact.facebookUrl || 'https://facebook.com'}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#7a5656] transition-colors"
                >
                  Facebook
                </a>
                <span aria-hidden="true" className="text-[#d8be9f]">/</span>
                <a
                  href={contact.instagramUrl || 'https://instagram.com'}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#7a5656] transition-colors"
                >
                  Instagram
                </a>
                <span aria-hidden="true" className="text-[#d8be9f]">/</span>
                <a
                  href={contact.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#16a34a] transition-colors"
                >
                  WhatsApp
                </a>
              </div>
            </div>
          </FadeUp>

          {/* Appointment Form */}
          <FadeUp delay={0.08} className="lg:col-span-7 bg-white p-8 sm:p-10 rounded-3xl border border-[#e4ceb2] shadow-[0_20px_50px_rgba(73,72,72,0.06)]">
            <AnimatePresence mode="wait">
              {successData ? (
                <motion.div
                  key="contact-success"
                  initial={{ opacity: 0, scale: 0.96, y: 10 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.35, ease: SPA_EASE }}
                  className="text-center py-8 space-y-4"
                >
                  <CheckCircle2 className="w-14 h-14 text-[#494848] mx-auto" />
                  <h4 className="text-3xl font-display font-medium text-[#494848]">
                    Thank You, {name}
                  </h4>
                  <p className="text-sm text-[#655f5e] font-light max-w-md mx-auto">
                    Your appointment booking for <strong>{service}</strong> on <strong>{date}</strong> has been registered with reference <strong>#{successData.bookingId}</strong>.
                  </p>
                  <div className="pt-4 flex flex-col sm:flex-row gap-3 justify-center">
                    <a
                      href={successData.whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-2 py-3 px-6 bg-[#25D366] text-white text-xs font-semibold uppercase tracking-wider rounded-xl shadow-md hover:bg-[#20ba5a] transition-colors"
                    >
                      <WhatsAppIcon className="w-4 h-4 shrink-0" />
                      Confirm on WhatsApp
                    </a>
                    <button
                      onClick={() => {
                        setSuccessData(null);
                        setName('');
                        setPhone('');
                        setEmail('');
                        setMessage('');
                      }}
                      className="py-3 px-6 text-xs font-semibold uppercase tracking-wider text-[#494848] bg-[#faf4ec] border border-[#d8be9f] rounded-xl hover:bg-[#f0e1cd] transition-colors cursor-pointer"
                    >
                      Book Another Service
                    </button>
                  </div>
                </motion.div>
              ) : (
                <motion.form
                  key="contact-form"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  onSubmit={handleSubmit}
                  className="space-y-5"
                >
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-wider text-[#655f5e] mb-1.5">
                        Full Name *
                      </label>
                      <input
                        type="text"
                        required
                        placeholder="Enter your name"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        className="w-full px-4 py-3 text-sm bg-[#faf4ec] border border-[#e4ceb2] rounded-xl text-[#494848] placeholder-[#a98585] focus:outline-none focus:ring-2 focus:ring-[#494848]"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-wider text-[#655f5e] mb-1.5">
                        Phone / WhatsApp *
                      </label>
                      <input
                        type="tel"
                        required
                        placeholder="0319 xxxxxxx"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        className="w-full px-4 py-3 text-sm bg-[#faf4ec] border border-[#e4ceb2] rounded-xl text-[#494848] placeholder-[#a98585] focus:outline-none focus:ring-2 focus:ring-[#494848]"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-wider text-[#655f5e] mb-1.5">
                        Email
                      </label>
                      <input
                        type="email"
                        placeholder="name@example.com"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="w-full px-4 py-3 text-sm bg-[#faf4ec] border border-[#e4ceb2] rounded-xl text-[#494848] placeholder-[#a98585] focus:outline-none focus:ring-2 focus:ring-[#494848]"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-wider text-[#655f5e] mb-1.5">
                        Preferred Date *
                      </label>
                      <input
                        type="date"
                        required
                        value={date}
                        onChange={(e) => setDate(e.target.value)}
                        className="w-full px-4 py-3 text-sm bg-[#faf4ec] border border-[#e4ceb2] rounded-xl text-[#494848] focus:outline-none focus:ring-2 focus:ring-[#494848]"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-[#655f5e] mb-1.5">
                      Treatment
                    </label>
                    <select
                      value={service}
                      onChange={(e) => setService(e.target.value)}
                      className="w-full px-4 py-3 text-sm bg-[#faf4ec] border border-[#e4ceb2] rounded-xl text-[#494848] focus:outline-none focus:ring-2 focus:ring-[#494848]"
                    >
                      {services.map((s) => (
                        <option key={s.id} value={s.title}>
                          {s.title} ({s.priceFormatted || `PKR ${s.price?.toLocaleString()}`})
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-[#655f5e] mb-1.5">
                      Notes or Preferences
                    </label>
                    <textarea
                      rows={3}
                      placeholder="Any pressure preference or focus areas..."
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      className="w-full px-4 py-3 text-sm bg-[#faf4ec] border border-[#e4ceb2] rounded-xl text-[#494848] placeholder-[#a98585] focus:outline-none focus:ring-2 focus:ring-[#494848]"
                    />
                  </div>

                  <motion.button
                    whileTap={{ scale: 0.98 }}
                    type="submit"
                    disabled={loading}
                    className="w-full py-4 px-6 text-xs font-semibold uppercase tracking-[0.16em] text-white bg-[#494848] hover:bg-[#3a3939] rounded-xl shadow-md transition-colors cursor-pointer"
                  >
                    {loading ? 'Submitting Request...' : 'Request Appointment'}
                  </motion.button>
                </motion.form>
              )}
            </AnimatePresence>
          </FadeUp>
        </div>
      </div>
    </div>
  );
};
