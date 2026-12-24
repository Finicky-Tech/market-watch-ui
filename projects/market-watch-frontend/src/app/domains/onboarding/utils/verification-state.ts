export type VerificationState = 'confirming' | 'expired' | 'used' | 'invalid';

export function verificationStateFromHttpStatus(status: number): VerificationState {
  if (status === 410) {
    return 'expired';
  }
  if (status === 409) {
    return 'used';
  }
  return 'invalid';
}
