export function validateBookInput(book: { name?: string; email?: string; date?: string }): string | null {
  if (!book.name || typeof book.name !== 'string' || book.name.trim() === '') {
    return 'Name is required and must be a non-empty string.';
  }
  if (!book.email || typeof book.email !== 'string' || !/^\S+@\S+\.\S+$/.test(book.email)) {
    return 'A valid email is required.';
  }
  if (!book.date || typeof book.date !== 'string') {
    return 'Date is required.';
  }
  const inputDate = new Date(book.date);
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  if (isNaN(inputDate.getTime()) || inputDate > today) {
    return 'Date must not be later than today.';
  }
  return null;
}
