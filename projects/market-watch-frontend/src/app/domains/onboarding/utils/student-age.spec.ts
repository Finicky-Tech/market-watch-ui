import { describe, expect, it } from 'vitest';
import { isAtLeastEighteen, latestEligibleDateOfBirth } from './student-age';

describe('student age validation', () => {
  const today = new Date('2026-12-23T12:00:00.000Z');

  it('calculates the latest date of birth eligible for student onboarding', () => {
    expect(latestEligibleDateOfBirth(today)).toBe('2008-12-23');
  });

  it('accepts a user who is 18 and rejects a younger user', () => {
    expect(isAtLeastEighteen('2008-12-23', today)).toBe(true);
    expect(isAtLeastEighteen('2008-12-24', today)).toBe(false);
  });

  it('rejects an empty or future date', () => {
    expect(isAtLeastEighteen('', today)).toBe(false);
    expect(isAtLeastEighteen('2027-01-01', today)).toBe(false);
    expect(isAtLeastEighteen('2008-02-30', today)).toBe(false);
  });

  it('handles a date of birth on a leap day', () => {
    expect(latestEligibleDateOfBirth(new Date('2024-02-29T12:00:00.000Z'))).toBe(
      '2006-02-28',
    );
  });
});
