import Link from 'next/link';

export default function PostCard({ post }) {
  return (
    <div
      className="bg-white border border-gray-200 rounded-xl p-5
                    hover:shadow-md hover:-translate-y-0.5 transition-all"
    >
      <h2 className="text-lg font-semibold text-gray-900 line-clamp-2 mb-2">
        {post.title}
      </h2>
      <p className="text-gray-500 text-sm line-clamp-2 mb-4">{post.body}</p>
      <Link
        href={`/posts/${post.id}`}
        className="text-indigo-600 text-sm font-medium hover:text-indigo-800
                   inline-flex items-center gap-1"
      >
        View Details →
      </Link>
    </div>
  );
}
