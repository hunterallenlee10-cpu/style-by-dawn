// npm run test:hours. The five cases from BUILD-SPEC 4.11, in America/New_York.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { hours, timeZone } from '../content/facts.ts';
import { shopStatus } from '../lib/hours.ts';

// December 2026: Sunday the 6th, Monday the 7th, Tuesday the 8th, Saturday the 12th. EST is UTC-5.
const at = (iso: string) => shopStatus(hours, new Date(iso), timeZone);

test('Sunday 5:03 PM is closed, next opening Tuesday', () => {
  const s = at('2026-12-06T17:03:00-05:00');
  assert.equal(s.text, 'Closed now. Opens Tuesday at 10 AM');
  assert.equal(s.open, false);
  assert.equal(s.todayOver, true);
});
test('Monday noon is closed all day', () => {
  assert.equal(at('2026-12-07T12:00:00-05:00').text, 'Closed now. Opens Tuesday at 10 AM');
});
test('Tuesday 9:59 AM opens today', () => {
  const s = at('2026-12-08T09:59:00-05:00');
  assert.equal(s.text, 'Opens today at 10 AM');
  assert.equal(s.todayOver, false);
});
test('Saturday 6:59 PM is open until 7', () => {
  const s = at('2026-12-12T18:59:00-05:00');
  assert.equal(s.text, 'Open now until 7 PM');
  assert.equal(s.open, true);
});
test('Saturday 7:00 PM is closed, next opening Sunday', () => {
  assert.equal(at('2026-12-12T19:00:00-05:00').text, 'Closed now. Opens Sunday at 11 AM');
});
test('Sunday 10:30 AM opens today at 11', () => {
  assert.equal(at('2026-12-06T10:30:00-05:00').text, 'Opens today at 11 AM');
});
test('summer time: Saturday 6:59 PM EDT is open', () => {
  assert.equal(at('2026-07-11T18:59:00-04:00').text, 'Open now until 7 PM');
});
