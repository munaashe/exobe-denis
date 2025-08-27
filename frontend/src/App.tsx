import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { fetchBooks, addBook } from './api/books';
import { useState } from 'react';

function Books() {
  const { data, isLoading, isError, error } = useQuery({
    queryKey: ['books'],
    queryFn: fetchBooks,
  });

  const queryClient = useQueryClient();
  const mutation = useMutation({
    mutationFn: addBook,
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['books'] }),
  });

  const [form, setForm] = useState({ name: '', email: '', date: '' });
  const [showModal, setShowModal] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);

  const validateEmail = (email: string) => {
    return /^\S+@\S+\.\S+$/.test(email);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    if (e.target.name === 'email') {
      setFormError(validateEmail(e.target.value) ? null : 'Invalid email address');
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateEmail(form.email)) {
      setFormError('Invalid email address');
      return;
    }
    setFormError(null);
    mutation.mutate(form);
  };

  return (
    <div className='p-24'>
      <h1 className='text-[32px] font-semibold'>Books</h1>

      <button onClick={() => setShowModal(true)} className="bg-blue-600 text-white px-4 py-2 my-8 rounded shadow hover:bg-blue-700 transition">Add Book</button>
      {isLoading && (
        <div className="flex items-center gap-2 justify-center">
          <span className="loader border-2 border-blue-600 border-t-transparent rounded-full w-6 h-6 animate-spin"></span>
          <span>Loading...</span>
        </div>
      )}
      {isError && <div>Error: {error instanceof Error ? error.message : 'Unknown error'}</div>}
      <ul className="mb-4">
        {data && data.map((book: any, idx: number) => (
          <li key={idx} className="py-2 px-4 border-b border-gray-200 flex flex-col md:flex-row md:items-center gap-2">
            <span className="font-semibold text-blue-700">{book.name}</span>
            <span className="text-gray-600">{book.email}</span>
            <span className="text-gray-500">{book.date}</span>
          </li>
        ))}
      </ul>

      {showModal && (
        <div className="fixed inset-0 bg-[#00000060] bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white p-8 rounded-lg min-w-[300px] relative shadow-lg">
            <button className="absolute top-2 right-2 text-2xl text-gray-400 hover:text-gray-700" onClick={() => setShowModal(false)}>
              &times;
            </button>
            <form onSubmit={handleSubmit} className="flex flex-col gap-4">
              <input name="name" placeholder="Name" value={form.name} onChange={handleChange} className="border px-3 py-2 rounded focus:outline-none focus:ring-2 focus:ring-blue-400" />
              <input name="email" placeholder="Email" value={form.email} onChange={handleChange} className={`border px-3 py-2 rounded focus:outline-none focus:ring-2 focus:ring-blue-400 ${formError ? 'border-red-500' : ''}`} />
              {formError && <span className="text-red-500 text-sm">{formError}</span>}
              <input
                name="date"
                type="date"
                value={form.date}
                onChange={handleChange}
                min={new Date().toISOString().split('T')[0]}
                className="border px-3 py-2 rounded focus:outline-none focus:ring-2 focus:ring-blue-400"
              />
              <button type="submit" disabled={mutation.isPending} className="bg-blue-600 text-white px-4 py-2 rounded shadow hover:bg-blue-700 transition">Add Book</button>
            </form>
            {mutation.isPending && (
              <div className="flex items-center gap-2 mt-4 justify-center">
                <span className="loader border-2 border-blue-600 border-t-transparent rounded-full w-6 h-6 animate-spin"></span>
                <span>Adding book...</span>
              </div>
            )}
            {mutation.isError && (
              <div className="text-red-500 mt-2 text-center">
                {mutation.error instanceof Error ? mutation.error.message : 'Unknown error'}
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

function App() {
  return (
    <Books />
  );
}

export default App;
