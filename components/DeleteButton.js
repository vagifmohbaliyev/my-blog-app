'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';

export default function DeleteButton({ id }) {
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  async function handleDelete() {
    const confirmDelete = confirm('Post silinsin?');
    if (!confirmDelete) return;

    setLoading(true);
    try {
      const res = await fetch(
        `https://blog-api-t6u0.onrender.com/posts/${id}`,
        { method: 'DELETE' },
      );
      if (!res.ok) throw new Error('Silinmədi');
      router.push('/');
      router.refresh();
    } catch (err) {
      alert('Xəta baş verdi.');
      setLoading(false);
    }
  }

  return (
    <button
      onClick={handleDelete}
      disabled={loading}
      className="bg-red-500 text-white px-5 py-2.5 rounded-lg font-medium
                 hover:bg-red-600 transition disabled:opacity-50"
    >
      {loading ? 'Silinir...' : '🗑️ Delete'}
    </button>
  );
}
