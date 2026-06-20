import EditForm from './EditForm';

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

export default async function EditPage({ params }) {
  const { id } = await params;
  const post = await getPost(id);

  if (!post) {
    return <p className="p-5 text-red-500">Post tapılmadı.</p>;
  }

  return <EditForm post={post} />;
}
