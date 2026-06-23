import { useEffect, useState, useContext } from 'react';
import { Link } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import { getAuthHeader } from '../utils/auth';
import Toast from '../components/Toast';

function DashboardPage() {
  const { user } = useContext(AuthContext);
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetch('http://localhost:4000/api/posts')
      .then((res) => res.json())
      .then((data) => {
        setPosts(data.filter((post) => post.author_id === user.user.id));
        setLoading(false);
      })
      .catch(() => {
        setError('Unable to load your posts.');
        setLoading(false);
      });
  }, [user.user.id]);

  const handleDelete = async (postId) => {
    try {
      const response = await fetch(`http://localhost:4000/api/posts/${postId}`, {
        method: 'DELETE',
        headers: getAuthHeader(),
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.message || 'Unable to delete post.');
      setPosts((prev) => prev.filter((post) => post.id !== postId));
    } catch (err) {
      setError(err.message);
    }
  };

  if (loading) return <p className="text-slate-600">Loading dashboard...</p>;

  return (
    <section className="space-y-6">
      <div className="rounded-3xl bg-white p-8 shadow-xl">
        <h1 className="text-3xl font-semibold text-slate-900">Dashboard</h1>
        <p className="mt-2 text-slate-600">Manage your posts and view recent activity.</p>
      </div>

      {error && <Toast message={error} type="error" />}

      <div className="grid gap-6 md:grid-cols-2">
        {posts.map((post) => (
          <div key={post.id} className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
            <h2 className="text-xl font-semibold text-slate-900">{post.title}</h2>
            <p className="mt-3 text-slate-600 overflow-hidden max-h-20">{post.content}</p>
            <div className="mt-5 flex flex-wrap gap-3">
              <Link
                to={`/posts/${post.id}`}
                className="rounded-2xl bg-slate-100 px-4 py-2 text-slate-700 hover:bg-slate-200"
              >
                View
              </Link>
              <Link
                to={`/edit/${post.id}`}
                className="rounded-2xl bg-indigo-600 px-4 py-2 text-white hover:bg-indigo-700"
              >
                Edit
              </Link>
              <button
                onClick={() => handleDelete(post.id)}
                className="rounded-2xl bg-rose-500 px-4 py-2 text-white hover:bg-rose-600"
              >
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default DashboardPage;
