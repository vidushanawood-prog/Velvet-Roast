import { FormEvent, RefObject, useEffect, useState } from 'react';
import { Calendar, CheckCircle2, ChevronDown, Clock, Mail, MapPin, Phone, Users } from 'lucide-react';
import { SHOP_DETAILS, TIME_SLOTS } from '../data/menuData';
import {
  clearSavedReservation,
  createReservationRecord,
  formatDisplayDate,
  formatGuestLabel,
  getTodayIsoDate,
  getTomorrowIsoDate,
  hasValidationErrors,
  loadSavedReservation,
  ReservationRecord,
  saveReservation,
  validateReservation,
  ValidationErrors,
} from '../utils/reservation';

interface ReservationFooterProps {
  nameInputRef: RefObject<HTMLInputElement | null>;
}

const GUEST_OPTIONS = [1, 2, 3, 4, 5, 6, 8];

export default function ReservationFooter({ nameInputRef }: ReservationFooterProps) {
  const todayIso = getTodayIsoDate();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [date, setDate] = useState(getTomorrowIsoDate());
  const [time, setTime] = useState('19:00');
  const [guests, setGuests] = useState(2);
  const [notes, setNotes] = useState('');
  const [errors, setErrors] = useState<ValidationErrors>({});
  const [confirmed, setConfirmed] = useState<ReservationRecord | null>(null);

  useEffect(() => {
    const existing = loadSavedReservation();
    if (existing) {
      setConfirmed(existing);
    }
  }, []);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const validationErrors = validateReservation(
      { name, email, date, time, guests, notes },
      todayIso
    );
    setErrors(validationErrors);

    if (hasValidationErrors(validationErrors)) {
      return;
    }

    const record = createReservationRecord({ name, email, date, time, guests, notes });
    saveReservation(record);
    setConfirmed(record);
    setName('');
    setEmail('');
    setNotes('');
  };

  const handleNewReservation = () => {
    clearSavedReservation();
    setConfirmed(null);
    setErrors({});
    setDate(getTomorrowIsoDate());
    setTime('19:00');
    setGuests(2);
    window.setTimeout(() => {
      nameInputRef.current?.focus();
    }, 60);
  };

  return (
    <footer
      id="reserve"
      className="relative w-full border-t border-[#D4AF72]/20 bg-[#0F0A08] pt-24 pb-12"
    >
      <div className="mx-auto max-w-6xl px-6 md:px-10">
        <div className="grid grid-cols-1 gap-14 lg:grid-cols-12 lg:gap-16">
          {/* Left Column: Visit & Contact Details */}
          <div className="flex flex-col justify-between lg:col-span-5">
            <div>
              <p className="text-xs font-medium tracking-[0.18em] text-[#D4AF72]">
                Visit &amp; Reservations
              </p>
              <h2 className="mt-3 font-display text-[clamp(2.15rem,4vw,3.3rem)] font-semibold leading-[1.08] text-[#FAF6F0]">
                Save your seat by the brass bar.
              </h2>
              <p className="mt-5 max-w-md text-sm leading-[1.75] text-[#C8BBA8]">
                Walk-ins are warmly welcomed each morning. For evening tasting flights, window tables, or groups of up to eight, reserve directly below.
              </p>

              <dl className="mt-10 space-y-6 border-t border-[#D4AF72]/15 pt-8 text-sm">
                <div className="flex items-start gap-3.5">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#D4AF72]" aria-hidden="true" />
                  <div>
                    <dt className="font-medium text-[#FAF6F0]">Address</dt>
                    <dd className="mt-1 text-[#C8BBA8]">
                      {SHOP_DETAILS.addressLine1}
                      <br />
                      {SHOP_DETAILS.addressLine2}
                    </dd>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <Clock className="mt-0.5 h-4 w-4 shrink-0 text-[#D4AF72]" aria-hidden="true" />
                  <div>
                    <dt className="font-medium text-[#FAF6F0]">Opening Hours</dt>
                    <dd className="mt-1 tabular-nums text-[#C8BBA8]">
                      {SHOP_DETAILS.hoursWeekday}
                      <br />
                      {SHOP_DETAILS.hoursWeekend}
                    </dd>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <Phone className="mt-0.5 h-4 w-4 shrink-0 text-[#D4AF72]" aria-hidden="true" />
                  <div>
                    <dt className="font-medium text-[#FAF6F0]">Contact</dt>
                    <dd className="mt-1 flex flex-col gap-1 text-[#C8BBA8]">
                      <a
                        href={`tel:${SHOP_DETAILS.phone.replace(/[^\d+]/g, '')}`}
                        className="tabular-nums transition-colors duration-200 hover:text-[#D4AF72]"
                      >
                        {SHOP_DETAILS.phone}
                      </a>
                      <a
                        href={`mailto:${SHOP_DETAILS.email}`}
                        className="inline-flex items-center gap-1.5 transition-colors duration-200 hover:text-[#D4AF72]"
                      >
                        <Mail className="h-3.5 w-3.5 text-[#D4AF72]/70" aria-hidden="true" />
                        {SHOP_DETAILS.email}
                      </a>
                    </dd>
                  </div>
                </div>
              </dl>
            </div>
          </div>

          {/* Right Column: Clean Contact / Reservation Form */}
          <div className="lg:col-span-7">
            <div className="rounded-sm border border-[#D4AF72]/20 bg-[#1A120E] p-6 sm:p-8 md:p-10">
              {confirmed ? (
                <div
                  className="flex flex-col"
                  role="status"
                  aria-live="polite"
                  data-testid="reservation-confirmation"
                >
                  <div className="flex items-center gap-3 text-[#D4AF72]">
                    <CheckCircle2 className="h-6 w-6 shrink-0" aria-hidden="true" />
                    <span className="text-xs font-semibold tracking-[0.16em]">
                      Reservation Confirmed
                    </span>
                  </div>

                  <h3 className="mt-4 font-display text-3xl font-semibold text-[#FAF6F0]">
                    We look forward to welcoming you, {confirmed.name}.
                  </h3>
                  <p className="mt-2 text-sm text-[#C8BBA8]">
                    Your confirmation reference is{' '}
                    <span className="font-semibold tabular-nums text-[#E8C991]">
                      {confirmed.reference}
                    </span>
                    . A copy has been prepared for {confirmed.email}.
                  </p>

                  <dl className="mt-7 grid grid-cols-1 gap-4 border-y border-[#D4AF72]/15 py-6 text-sm sm:grid-cols-3">
                    <div>
                      <dt className="text-xs text-[#B0A08C]">Date</dt>
                      <dd className="mt-1 font-medium tabular-nums text-[#FAF6F0]">
                        {formatDisplayDate(confirmed.date)}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-xs text-[#B0A08C]">Time</dt>
                      <dd className="mt-1 font-medium tabular-nums text-[#FAF6F0]">
                        {confirmed.time}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-xs text-[#B0A08C]">Party Size</dt>
                      <dd className="mt-1 font-medium tabular-nums text-[#FAF6F0]">
                        {formatGuestLabel(confirmed.guests)}
                      </dd>
                    </div>
                  </dl>

                  {confirmed.notes && (
                    <p className="mt-5 text-sm text-[#C8BBA8]">
                      <span className="font-medium text-[#FAF6F0]">Seating note:</span>{' '}
                      {confirmed.notes}
                    </p>
                  )}

                  <div className="mt-8">
                    <button
                      type="button"
                      onClick={handleNewReservation}
                      className="min-h-[44px] cursor-pointer rounded-sm border border-[#D4AF72]/50 bg-transparent px-6 py-2.5 text-xs font-semibold tracking-[0.06em] text-[#F3ECE1] transition-colors duration-200 hover:border-[#D4AF72] hover:bg-[#D4AF72]/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D4AF72]"
                    >
                      Make Another Reservation
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-6">
                  <div>
                    <h3 className="font-display text-2xl font-semibold text-[#FAF6F0]">
                      Reserve a Table
                    </h3>
                    <p className="mt-1 text-xs text-[#B0A08C]">
                      Instant request confirmation · No deposit required
                    </p>
                  </div>

                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="reserve-name"
                        className="mb-2 block text-xs font-medium tracking-[0.04em] text-[#E5D9C7]"
                      >
                        Full Name
                      </label>
                      <input
                        ref={nameInputRef}
                        id="reserve-name"
                        name="name"
                        type="text"
                        autoComplete="name"
                        value={name}
                        onChange={(e) => {
                          setName(e.target.value);
                          if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
                        }}
                        placeholder="Elena Vance"
                        aria-invalid={Boolean(errors.name)}
                        aria-describedby={errors.name ? 'error-name' : undefined}
                        className={`min-h-[46px] w-full rounded-sm border bg-[#140E0B] px-4 py-2.5 text-sm text-[#FAF6F0] placeholder:text-[#8E7F6D] transition-colors duration-200 focus:border-[#D4AF72] focus:outline-none ${
                          errors.name ? 'border-[#E58D7D]' : 'border-[#D4AF72]/20'
                        }`}
                      />
                      {errors.name && (
                        <p id="error-name" className="mt-1.5 text-xs text-[#F2A699]">
                          {errors.name}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="reserve-email"
                        className="mb-2 block text-xs font-medium tracking-[0.04em] text-[#E5D9C7]"
                      >
                        Email Address
                      </label>
                      <input
                        id="reserve-email"
                        name="email"
                        type="email"
                        autoComplete="email"
                        value={email}
                        onChange={(e) => {
                          setEmail(e.target.value);
                          if (errors.email) setErrors((prev) => ({ ...prev, email: undefined }));
                        }}
                        placeholder="elena@example.com"
                        aria-invalid={Boolean(errors.email)}
                        aria-describedby={errors.email ? 'error-email' : undefined}
                        className={`min-h-[46px] w-full rounded-sm border bg-[#140E0B] px-4 py-2.5 text-sm text-[#FAF6F0] placeholder:text-[#8E7F6D] transition-colors duration-200 focus:border-[#D4AF72] focus:outline-none ${
                          errors.email ? 'border-[#E58D7D]' : 'border-[#D4AF72]/20'
                        }`}
                      />
                      {errors.email && (
                        <p id="error-email" className="mt-1.5 text-xs text-[#F2A699]">
                          {errors.email}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-3">
                    <div>
                      <label
                        htmlFor="reserve-date"
                        className="mb-2 flex items-center gap-1.5 text-xs font-medium tracking-[0.04em] text-[#E5D9C7]"
                      >
                        <Calendar className="h-3.5 w-3.5 text-[#D4AF72]" aria-hidden="true" />
                        Date
                      </label>
                      <input
                        id="reserve-date"
                        name="date"
                        type="date"
                        min={todayIso}
                        value={date}
                        onChange={(e) => {
                          setDate(e.target.value);
                          if (errors.date) setErrors((prev) => ({ ...prev, date: undefined }));
                        }}
                        aria-invalid={Boolean(errors.date)}
                        aria-describedby={errors.date ? 'error-date' : undefined}
                        className={`min-h-[46px] w-full rounded-sm border bg-[#140E0B] px-3.5 py-2.5 text-sm tabular-nums text-[#FAF6F0] transition-colors duration-200 focus:border-[#D4AF72] focus:outline-none [color-scheme:dark] ${
                          errors.date ? 'border-[#E58D7D]' : 'border-[#D4AF72]/20'
                        }`}
                      />
                      {errors.date && (
                        <p id="error-date" className="mt-1.5 text-xs text-[#F2A699]">
                          {errors.date}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="reserve-time"
                        className="mb-2 flex items-center gap-1.5 text-xs font-medium tracking-[0.04em] text-[#E5D9C7]"
                      >
                        <Clock className="h-3.5 w-3.5 text-[#D4AF72]" aria-hidden="true" />
                        Time
                      </label>
                      <div className="relative">
                        <select
                          id="reserve-time"
                          name="time"
                          value={time}
                          onChange={(e) => {
                            setTime(e.target.value);
                            if (errors.time) setErrors((prev) => ({ ...prev, time: undefined }));
                          }}
                          className="min-h-[46px] w-full appearance-none rounded-sm border border-[#D4AF72]/20 bg-[#140E0B] pl-3.5 pr-9 py-2.5 text-sm tabular-nums text-[#FAF6F0] transition-colors duration-200 focus:border-[#D4AF72] focus:outline-none"
                        >
                          {TIME_SLOTS.map((slot) => (
                            <option key={slot} value={slot}>
                              {slot}
                            </option>
                          ))}
                        </select>
                        <ChevronDown
                          className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#C8BBA8]"
                          aria-hidden="true"
                        />
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="reserve-guests"
                        className="mb-2 flex items-center gap-1.5 text-xs font-medium tracking-[0.04em] text-[#E5D9C7]"
                      >
                        <Users className="h-3.5 w-3.5 text-[#D4AF72]" aria-hidden="true" />
                        Guests
                      </label>
                      <div className="relative">
                        <select
                          id="reserve-guests"
                          name="guests"
                          value={guests}
                          onChange={(e) => setGuests(Number(e.target.value))}
                          className="min-h-[46px] w-full appearance-none rounded-sm border border-[#D4AF72]/20 bg-[#140E0B] pl-3.5 pr-9 py-2.5 text-sm tabular-nums text-[#FAF6F0] transition-colors duration-200 focus:border-[#D4AF72] focus:outline-none"
                        >
                          {GUEST_OPTIONS.map((count) => (
                            <option key={count} value={count}>
                              {formatGuestLabel(count)}
                            </option>
                          ))}
                        </select>
                        <ChevronDown
                          className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#C8BBA8]"
                          aria-hidden="true"
                        />
                      </div>
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="reserve-notes"
                      className="mb-2 block text-xs font-medium tracking-[0.04em] text-[#E5D9C7]"
                    >
                      Seating Note or Message (Optional)
                    </label>
                    <textarea
                      id="reserve-notes"
                      name="notes"
                      rows={3}
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      placeholder="Window table, tasting flight request, or dietary note..."
                      className="w-full resize-none rounded-sm border border-[#D4AF72]/20 bg-[#140E0B] px-4 py-3 text-sm text-[#FAF6F0] placeholder:text-[#8E7F6D] transition-colors duration-200 focus:border-[#D4AF72] focus:outline-none"
                    />
                  </div>

                  <button
                    type="submit"
                    className="min-h-[48px] w-full cursor-pointer rounded-sm bg-[#D4AF72] px-7 py-3.5 text-sm font-semibold tracking-[0.05em] text-[#140E0B] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#E8C991] active:translate-y-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D4AF72]"
                  >
                    Confirm Reservation
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>

        {/* Quiet Footer Bottom Bar */}
        <div className="mt-20 flex flex-col items-center justify-between gap-4 border-t border-[#D4AF72]/14 pt-8 text-xs text-[#B0A08C] sm:flex-row">
          <div className="flex items-center gap-3">
            <span className="font-display text-lg font-semibold text-[#F3ECE1]">
              Velvet Roast
            </span>
            <span className="text-[#D4AF72]/40" aria-hidden="true">·</span>
            <span>© {new Date().getFullYear()} Velvet Roast Coffee Co.</span>
          </div>

          <nav aria-label="Footer navigation" className="flex items-center gap-6">
            <a href="#top" className="transition-colors duration-200 hover:text-[#D4AF72]">
              Top
            </a>
            <a href="#menu" className="transition-colors duration-200 hover:text-[#D4AF72]">
              Menu
            </a>
            <a href="#story" className="transition-colors duration-200 hover:text-[#D4AF72]">
              Story
            </a>
            <a href="#roastery" className="transition-colors duration-200 hover:text-[#D4AF72]">
              Roastery
            </a>
          </nav>
        </div>
      </div>
    </footer>
  );
}
