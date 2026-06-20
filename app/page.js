import Link from 'next/link';
import PostCard from '@/components/PostCard';

async function getPosts() {
  try {
    const res = await fetch('https://blog-api-t6u0.onrender.com/posts', {
      cache: 'no-store',
    });
    if (!res.ok) return [];
    return res.json();
  } catch (err) {
    return [];
  }
}

export default async function Home() {
  const posts = await getPosts();

  return (
    <main className="min-h-screen bg-gray-50">
      <div className="max-w-5xl mx-auto p-6">
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Blog Posts</h1>
            <p className="text-gray-500 text-sm mt-1">
              {posts.length} post tapıldı
            </p>
          </div>
          <Link
            href="/create"
            className="bg-indigo-600 text-white px-5 py-2.5 rounded-lg font-medium
                       hover:bg-indigo-700 transition shadow-sm"
          >
            + Create Post
          </Link>
        </div>

        {posts.length === 0 && (
          <div className="text-center py-16 bg-white rounded-xl border border-gray-200">
            <p className="text-gray-400">
              Postlar tapılmadı və ya API hələ oyanır.
            </p>
          </div>
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {posts.map((post) => (
            <PostCard key={post.id} post={post} />
          ))}
        </div>
      </div>
    </main>
  );
}
