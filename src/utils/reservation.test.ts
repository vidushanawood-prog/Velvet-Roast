import test from 'node:test';
import assert from 'node:assert/strict';
import {
  createReservationRecord,
  formatDisplayDate,
  formatGuestLabel,
  generateReservationReference,
  hasValidationErrors,
  validateReservation,
} from './reservation';
import { filterTastingMenu, formatPrice, TASTING_MENU } from '../data/menuData';

test('validateReservation catches missing required fields', () => {
  const errors = validateReservation(
    {
      name: '   ',
      email: '',
      date: '',
      time: '',
      guests: 2,
      notes: '',
    },
    '2026-12-26'
  );
  assert.equal(hasValidationErrors(errors), true);
  assert.ok(errors.name);
  assert.ok(errors.email);
  assert.ok(errors.date);
  assert.ok(errors.time);
  assert.equal(errors.guests, undefined);
});

test('validateReservation rejects invalid email and past date', () => {
  const errors = validateReservation(
    {
      name: 'Elena Vance',
      email: 'not-an-email',
      date: '2026-12-20',
      time: '19:00',
      guests: 12,
      notes: '',
    },
    '2026-12-26'
  );
  assert.ok(errors.email);
  assert.ok(errors.date);
  assert.ok(errors.guests);
});

test('validateReservation passes for a complete future booking', () => {
  const errors = validateReservation(
    {
      name: 'Elena Vance',
      email: 'elena@example.com',
      date: '2026-12-27',
      time: '19:00',
      guests: 2,
      notes: 'Window seat',
    },
    '2026-12-26'
  );
  assert.equal(hasValidationErrors(errors), false);
});

test('generateReservationReference formats year and 4-digit code', () => {
  const ref = generateReservationReference(new Date(2026, 11, 26), 0.5);
  assert.equal(ref, 'VR-2026-5500');
});

test('createReservationRecord trims strings and formats display labels', () => {
  const record = createReservationRecord(
    {
      name: '  Marcus Reid  ',
      email: ' marcus@example.com ',
      date: '2026-12-28',
      time: '09:30',
      guests: 1,
      notes: '  Quiet corner  ',
    },
    new Date(2026, 11, 26),
    0.25
  );
  assert.equal(record.name, 'Marcus Reid');
  assert.equal(record.email, 'marcus@example.com');
  assert.equal(record.notes, 'Quiet corner');
  assert.equal(record.reference, 'VR-2026-3250');
  assert.equal(formatGuestLabel(record.guests), '1 guest');
  assert.equal(formatGuestLabel(4), '4 guests');
  assert.match(formatDisplayDate('2026-12-28'), /Dec 28, 2026/);
});

test('menu helpers format prices and filter categories accurately', () => {
  assert.equal(formatPrice(6.5), '$6.50');
  assert.equal(formatPrice(14), '$14.00');
  assert.equal(filterTastingMenu(TASTING_MENU, 'All').length, TASTING_MENU.length);
  const slowPours = filterTastingMenu(TASTING_MENU, 'Slow Pour');
  assert.ok(slowPours.length > 0);
  assert.ok(slowPours.every((item) => item.category === 'Slow Pour'));
});
