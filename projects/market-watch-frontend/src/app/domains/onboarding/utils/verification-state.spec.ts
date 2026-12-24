import { describe, expect, it } from 'vitest';
import { verificationStateFromHttpStatus } from './verification-state';

describe('verificationStateFromHttpStatus', () => {
  it('maps 410 to expired', () => {
    expect(verificationStateFromHttpStatus(410)).toBe('expired');
  });

  it('maps 409 to used', () => {
    expect(verificationStateFromHttpStatus(409)).toBe('used');
  });

  it('maps other statuses to invalid', () => {
    expect(verificationStateFromHttpStatus(400)).toBe('invalid');
    expect(verificationStateFromHttpStatus(500)).toBe('invalid');
  });
});
