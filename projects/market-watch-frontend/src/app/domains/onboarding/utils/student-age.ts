export function latestEligibleDateOfBirth(today = new Date()): string {
  const year = today.getFullYear() - 18;
  const month = today.getMonth();
  const lastDayOfMonth = new Date(year, month + 1, 0).getDate();
  const day = Math.min(today.getDate(), lastDayOfMonth);
  return `${year}-${String(month + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
}

export function isAtLeastEighteen(dateOfBirth: string, today = new Date()): boolean {
  if (!dateOfBirth) {
    return false;
  }
  if (!/^\d{4}-\d{2}-\d{2}$/.test(dateOfBirth)) {
    return false;
  }
  const parsedDate = new Date(`${dateOfBirth}T00:00:00.000Z`);
  if (
    Number.isNaN(parsedDate.getTime()) ||
    parsedDate.toISOString().slice(0, 10) !== dateOfBirth
  ) {
    return false;
  }
  return dateOfBirth <= latestEligibleDateOfBirth(today);
}
