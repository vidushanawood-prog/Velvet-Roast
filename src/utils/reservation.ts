export interface ReservationInput {
  name: string;
  email: string;
  date: string;
  time: string;
  guests: number;
  notes: string;
}

export interface ReservationRecord extends ReservationInput {
  reference: string;
  createdAt: string;
}

export interface ValidationErrors {
  name?: string;
  email?: string;
  date?: string;
  time?: string;
  guests?: string;
}

export const RESERVATION_STORAGE_KEY = 'velvet_roast_latest_reservation';

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function getTodayIsoDate(now: Date = new Date()): string {
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const day = String(now.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

export function getTomorrowIsoDate(now: Date = new Date()): string {
  const next = new Date(now.getTime());
  next.setDate(next.getDate() + 1);
  return getTodayIsoDate(next);
}

export function validateReservation(
  input: ReservationInput,
  todayIso: string = getTodayIsoDate()
): ValidationErrors {
  const errors: ValidationErrors = {};

  if (!input.name.trim()) {
    errors.name = 'Please enter your full name.';
  } else if (input.name.trim().length < 2) {
    errors.name = 'Name must be at least 2 characters.';
  }

  if (!input.email.trim()) {
    errors.email = 'Please enter your email address.';
  } else if (!EMAIL_PATTERN.test(input.email.trim())) {
    errors.email = 'Please enter a valid email address.';
  }

  if (!input.date.trim()) {
    errors.date = 'Please select a preferred date.';
  } else if (input.date < todayIso) {
    errors.date = 'Please choose today or an upcoming date.';
  }

  if (!input.time.trim()) {
    errors.time = 'Please choose a seating time.';
  }

  if (!Number.isInteger(input.guests) || input.guests < 1 || input.guests > 10) {
    errors.guests = 'Party size must be between 1 and 10 guests.';
  }

  return errors;
}

export function hasValidationErrors(errors: ValidationErrors): boolean {
  return Object.keys(errors).length > 0;
}

export function generateReservationReference(
  seedDate: Date = new Date(),
  randomValue: number = Math.random()
): string {
  const year = seedDate.getFullYear();
  const numeric = Math.floor(1000 + randomValue * 9000);
  return `VR-${year}-${numeric}`;
}

export function createReservationRecord(
  input: ReservationInput,
  now: Date = new Date(),
  randomValue: number = Math.random()
): ReservationRecord {
  return {
    name: input.name.trim(),
    email: input.email.trim(),
    date: input.date.trim(),
    time: input.time.trim(),
    guests: input.guests,
    notes: input.notes.trim(),
    reference: generateReservationReference(now, randomValue),
    createdAt: now.toISOString(),
  };
}

export function formatGuestLabel(guests: number): string {
  return guests === 1 ? '1 guest' : `${guests} guests`;
}

export function formatDisplayDate(isoDate: string): string {
  const parts = isoDate.split('-').map(Number);
  if (parts.length !== 3 || parts.some((n) => Number.isNaN(n))) {
    return isoDate;
  }
  const [year, month, day] = parts;
  const dateObj = new Date(year, month - 1, day);
  return dateObj.toLocaleDateString('en-US', {
    weekday: 'short',
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });
}

export function loadSavedReservation(): ReservationRecord | null {
  if (typeof window === 'undefined' || !window.localStorage) {
    return null;
  }
  try {
    const raw = window.localStorage.getItem(RESERVATION_STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Partial<ReservationRecord>;
    if (
      typeof parsed.reference === 'string' &&
      typeof parsed.name === 'string' &&
      typeof parsed.email === 'string' &&
      typeof parsed.date === 'string' &&
      typeof parsed.time === 'string' &&
      typeof parsed.guests === 'number'
    ) {
      return {
        reference: parsed.reference,
        name: parsed.name,
        email: parsed.email,
        date: parsed.date,
        time: parsed.time,
        guests: parsed.guests,
        notes: typeof parsed.notes === 'string' ? parsed.notes : '',
        createdAt: typeof parsed.createdAt === 'string' ? parsed.createdAt : '',
      };
    }
    return null;
  } catch {
    return null;
  }
}

export function saveReservation(record: ReservationRecord): void {
  if (typeof window === 'undefined' || !window.localStorage) {
    return;
  }
  try {
    window.localStorage.setItem(RESERVATION_STORAGE_KEY, JSON.stringify(record));
  } catch {
    // Ignore storage quota or restricted mode errors
  }
}

export function clearSavedReservation(): void {
  if (typeof window === 'undefined' || !window.localStorage) {
    return;
  }
  try {
    window.localStorage.removeItem(RESERVATION_STORAGE_KEY);
  } catch {
    // Ignore storage errors
  }
}
