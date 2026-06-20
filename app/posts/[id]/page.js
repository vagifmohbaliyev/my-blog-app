import Link from 'next/link';
import DeleteButton from '@/components/DeleteButton';

async function getPost(id) {
  try {
    const res = await fetch(`https://blog-api-t6u0.onrender.com/posts/${id}`, {
      cache: 'no-store',
    });
    if (!res.ok) return null;
    return res.json();
  } catch (err) {
    return null;
  }
}

export default async function PostDetail({ params }) {
  const { id } = await params;
  const post = await getPost(id);

  if (!post) {
    return (
      <div className="max-w-3xl mx-auto p-5">
        <p className="text-red-500">Post tapılmadı.</p>
        <Link href="/" className="text-blue-500 mt-4 inline-block">
          Ana səhifəyə qayıt
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto p-5">
      <h1 className="text-3xl font-bold">{post.title}</h1>
      <p className="mt-4">{post.body}</p>
      <div className="flex gap-3 mt-5">
        <Link
          href={`/posts/${post.id}/edit`}
          className="bg-yellow-500 text-white px-4 py-2 rounded"
        >
          Edit
        </Link>
        <DeleteButton id={post.id} />
      </div>
    </div>
  );
}
