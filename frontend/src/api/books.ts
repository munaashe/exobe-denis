export async function fetchBooks() {
  const res = await fetch('http://localhost:3000/books');
  if (!res.ok) throw new Error('Failed to fetch books');
  return res.json();
}

export async function addBook(book: { name: string; email: string; date: string }) {
  const res = await fetch('http://localhost:3000/books', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(book),
  });
  if (!res.ok) throw new Error(await res.text());
  return res.json();
}
