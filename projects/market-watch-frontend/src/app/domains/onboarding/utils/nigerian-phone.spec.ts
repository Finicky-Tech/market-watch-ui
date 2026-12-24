import { describe, expect, it } from 'vitest';
import { isValidNigerianMobileNumber } from './nigerian-phone';

describe('isValidNigerianMobileNumber', () => {
  it('accepts the 11-digit local format', () => {
    expect(isValidNigerianMobileNumber('08012345678')).toBe(true);
  });

  it('accepts Nigerian international prefixes', () => {
    expect(isValidNigerianMobileNumber('+2348012345678')).toBe(true);
    expect(isValidNigerianMobileNumber('2348012345678')).toBe(true);
  });

  it('rejects invalid and short numbers', () => {
    expect(isValidNigerianMobileNumber('0801234567')).toBe(false);
    expect(isValidNigerianMobileNumber('+448012345678')).toBe(false);
  });
});
