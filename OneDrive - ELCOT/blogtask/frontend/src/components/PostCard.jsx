import { Link } from 'react-router-dom';

function PostCard({ post }) {
  return (
    <article className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm hover:shadow-lg transition">
      <div className="flex items-center justify-between gap-4 text-xs uppercase tracking-[0.2em] text-slate-500">
        <span>{post.author_name}</span>
        <span>{new Date(post.created_at).toLocaleDateString()}</span>
      </div>
      <h2 className="mt-4 text-2xl font-semibold text-slate-900">{post.title}</h2>
      <p className="mt-3 text-slate-600 overflow-hidden max-h-20">{post.content}</p>
      <Link to={`/posts/${post.id}`} className="mt-5 inline-flex text-indigo-600 hover:text-indigo-700">
        Read more →
      </Link>
    </article>
  );
}

export default PostCard;
