import React, { useState } from 'react';
import { Calendar as CalendarIcon, Clock, Users, MapPin, CheckCircle, Sparkles, Send, Heart } from 'lucide-react';
import confetti from 'canvas-confetti';
import { api } from '../services/api';

export function ReservationSection({ sectionRef }) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [date, setDate] = useState(() => {
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    return tomorrow.toISOString().split('T')[0];
  });
  const [time, setTime] = useState('10:30 AM');
  const [guests, setGuests] = useState('2');
  const [seatingPreference, setSeatingPreference] = useState('Garden Terrace & Plants');
  const [specialRequests, setSpecialRequests] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [confirmedBooking, setConfirmedBooking] = useState(null);
  const [errorMsg, setErrorMsg] = useState('');

  const timeSlots = [
    '08:30 AM', '09:30 AM', '10:30 AM', '11:30 AM',
    '01:00 PM', '02:30 PM', '04:00 PM', '05:30 PM',
    '07:00 PM', '08:30 PM', '09:30 PM'
  ];

  const seatingOptions = [
    'Garden Terrace & Plants',
    'Sunlit Window Alcove',
    'Quiet Study & Work Corner',
    'Barista Brew Bar',
    'Main Botanical Lounge',
  ];

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !phone.trim()) {
      setErrorMsg('Please complete your name, email, and phone number.');
      return;
    }

    setErrorMsg('');
    setIsSubmitting(true);

    try {
      const payload = {
        name,
        email,
        phone,
        date,
        time,
        guests: Number(guests),
        seatingPreference,
        specialRequests,
      };

      const result = await api.createReservation(payload);

      confetti({
        particleCount: 70,
        spread: 60,
        origin: { y: 0.7 },
        colors: ['#D4A373', '#7D9471', '#C86D51'],
      });

      setConfirmedBooking(result.data || {
        bookingReference: `AERETBL-${Date.now().toString().slice(-5)}`,
        name,
        date,
        time,
        guests,
        seatingPreference,
      });
    } catch (err) {
      setErrorMsg(err.message || 'Could not complete reservation. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleReset = () => {
    setConfirmedBooking(null);
    setName('');
    setEmail('');
    setPhone('');
    setSpecialRequests('');
  };

  return (
    <section
      id="reserve"
      ref={sectionRef}
      className="py-24 relative bg-aere-surface/50 border-t border-aere-border/60"
    >
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto space-y-3 mb-14">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-aere-card border border-aere-border text-xs font-mono text-aere-caramel uppercase">
            <CalendarIcon className="w-3.5 h-3.5" /> Hospitality
          </div>
          <h2 className="font-serif-title text-3xl sm:text-5xl font-bold text-aere-cream">
            Reserve a Table
          </h2>
          <p className="text-sm text-aere-cream/70 leading-relaxed font-light">
            Whether for a quiet morning reading session, deep work, or catching up over artisan lattes, your table will be waiting with fresh cold water.
          </p>
        </div>

        {/* Card Form or Confirmation View */}
        <div className="bg-aere-card border border-aere-border rounded-3xl p-6 sm:p-10 shadow-2xl relative overflow-hidden">
          {confirmedBooking ? (
            /* Confirmed Booking Card */
            <div className="py-8 text-center max-w-lg mx-auto space-y-6 animate-fadeIn">
              <div className="w-16 h-16 rounded-full bg-emerald-950/80 border border-emerald-500/40 text-emerald-400 mx-auto flex items-center justify-center">
                <CheckCircle className="w-10 h-10" />
              </div>

              <div>
                <span className="text-xs font-mono uppercase tracking-widest text-aere-caramel block mb-1">
                  Reservation Confirmed
                </span>
                <h3 className="font-serif-title text-3xl font-bold text-aere-cream">
                  Your table is waiting.
                </h3>
                <p className="text-sm text-aere-muted mt-2">
                  We look forward to welcoming you, <strong className="text-aere-cream">{confirmedBooking.name}</strong>.
                </p>
              </div>

              {/* Booking Summary Ticket */}
              <div className="p-6 rounded-2xl bg-aere-surface border border-aere-border text-left font-mono text-xs space-y-3 shadow-inner">
                <div className="flex justify-between items-center pb-2 border-b border-aere-border/60">
                  <span className="text-aere-muted">Booking Reference:</span>
                  <span className="text-aere-caramel font-bold text-sm">{confirmedBooking.bookingReference}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-aere-muted">Date:</span>
                  <span className="text-aere-cream">{confirmedBooking.date}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-aere-muted">Time:</span>
                  <span className="text-aere-cream">{confirmedBooking.time}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-aere-muted">Party Size:</span>
                  <span className="text-aere-cream">{confirmedBooking.guests} Guests</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-aere-muted">Seating Area:</span>
                  <span className="text-aere-sage">{confirmedBooking.seatingPreference}</span>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-3 pt-2">
                <button
                  onClick={handleReset}
                  className="flex-1 py-3 rounded-xl bg-aere-surface hover:bg-aere-border text-aere-cream font-medium text-xs uppercase tracking-wider transition-colors border border-aere-border"
                >
                  Book Another Table
                </button>
                <a
                  href="#location"
                  className="flex-1 py-3 rounded-xl bg-gradient-to-r from-aere-caramel to-aere-terracotta text-aere-bg font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-2 hover:brightness-110 transition-all"
                >
                  <MapPin className="w-3.5 h-3.5" /> View Café Location
                </a>
              </div>
            </div>
          ) : (
            /* Reservation Form */
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                {/* Name */}
                <div>
                  <label className="text-xs font-mono uppercase tracking-wider text-aere-muted block mb-1.5">
                    Your Full Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="e.g. Maya Sen"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-aere-surface border border-aere-border text-sm text-aere-cream placeholder:text-aere-muted/50 focus:outline-none focus:border-aere-caramel"
                  />
                </div>

                {/* Email */}
                <div>
                  <label className="text-xs font-mono uppercase tracking-wider text-aere-muted block mb-1.5">
                    Email Address *
                  </label>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="e.g. maya@domain.com"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-aere-surface border border-aere-border text-sm text-aere-cream placeholder:text-aere-muted/50 focus:outline-none focus:border-aere-caramel"
                  />
                </div>

                {/* Phone */}
                <div>
                  <label className="text-xs font-mono uppercase tracking-wider text-aere-muted block mb-1.5">
                    Phone Number *
                  </label>
                  <input
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+91 98765 43210"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-aere-surface border border-aere-border text-sm text-aere-cream placeholder:text-aere-muted/50 focus:outline-none focus:border-aere-caramel"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                {/* Date */}
                <div>
                  <label className="text-xs font-mono uppercase tracking-wider text-aere-muted block mb-1.5">
                    Date *
                  </label>
                  <input
                    type="date"
                    required
                    value={date}
                    onChange={(e) => setDate(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-aere-surface border border-aere-border text-sm text-aere-cream focus:outline-none focus:border-aere-caramel"
                  />
                </div>

                {/* Time Slot */}
                <div>
                  <label className="text-xs font-mono uppercase tracking-wider text-aere-muted block mb-1.5">
                    Preferred Time *
                  </label>
                  <select
                    value={time}
                    onChange={(e) => setTime(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-aere-surface border border-aere-border text-sm text-aere-cream focus:outline-none focus:border-aere-caramel"
                  >
                    {timeSlots.map((t) => (
                      <option key={t} value={t} className="bg-aere-card text-aere-cream">
                        {t}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Guests */}
                <div>
                  <label className="text-xs font-mono uppercase tracking-wider text-aere-muted block mb-1.5">
                    Number of Guests *
                  </label>
                  <select
                    value={guests}
                    onChange={(e) => setGuests(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-aere-surface border border-aere-border text-sm text-aere-cream focus:outline-none focus:border-aere-caramel"
                  >
                    {[1, 2, 3, 4, 5, 6, 8, 10, 12].map((g) => (
                      <option key={g} value={g} className="bg-aere-card text-aere-cream">
                        {g} {g === 1 ? 'Guest (Solo)' : 'Guests'}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Seating Preference */}
              <div>
                <label className="text-xs font-mono uppercase tracking-wider text-aere-muted block mb-2">
                  Seating Area Preference
                </label>
                <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-2">
                  {seatingOptions.map((opt) => (
                    <button
                      key={opt}
                      type="button"
                      onClick={() => setSeatingPreference(opt)}
                      className={`p-2.5 rounded-xl text-xs font-medium border text-center transition-all ${
                        seatingPreference === opt
                          ? 'border-aere-caramel bg-aere-caramel/15 text-aere-caramel font-bold shadow-md'
                          : 'border-aere-border bg-aere-surface text-aere-cream/70 hover:border-aere-borderLight'
                      }`}
                    >
                      {opt}
                    </button>
                  ))}
                </div>
              </div>

              {/* Special Requests */}
              <div>
                <label className="text-xs font-mono uppercase tracking-wider text-aere-muted block mb-1.5">
                  Special Notes & Requests (Optional)
                </label>
                <input
                  type="text"
                  value={specialRequests}
                  onChange={(e) => setSpecialRequests(e.target.value)}
                  placeholder="e.g. Birthday celebration, prefer near large plants, high-speed plug point..."
                  className="w-full px-3.5 py-2.5 rounded-xl bg-aere-surface border border-aere-border text-sm text-aere-cream placeholder:text-aere-muted/50 focus:outline-none focus:border-aere-caramel"
                />
              </div>

              {errorMsg && (
                <p className="text-xs text-red-400 font-mono text-center">{errorMsg}</p>
              )}

              {/* Submit CTA */}
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full py-4 rounded-2xl bg-gradient-to-r from-aere-caramel via-aere-terracotta to-aere-caramel text-aere-bg font-bold tracking-widest uppercase text-xs sm:text-sm flex items-center justify-center gap-2 hover:brightness-110 shadow-xl shadow-aere-caramel/20 transition-all hover:scale-[1.01] disabled:opacity-50"
              >
                {isSubmitting ? (
                  <span>Reserving Table...</span>
                ) : (
                  <>
                    <Sparkles className="w-4 h-4" />
                    Confirm Table Reservation
                  </>
                )}
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}

