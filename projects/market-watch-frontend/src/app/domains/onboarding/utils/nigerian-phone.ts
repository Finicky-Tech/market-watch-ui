export function isValidNigerianMobileNumber(value: string): boolean {
  return /^(?:\+234|234|0)\d{10}$/i.test(value.trim());
}
