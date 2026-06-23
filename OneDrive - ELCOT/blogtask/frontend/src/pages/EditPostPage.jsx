import { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { getAuthHeader } from '../utils/auth';
import Toast from '../components/Toast';

function EditPostPage() {
  const { id } = useParams();
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    fetch(`http://localhost:4000/api/posts/${id}`)
      .then((res) => res.json())
      .then((post) => {
        setTitle(post.title);
        setContent(post.content);
        setLoading(false);
      })
      .catch(() => {
        setError('Unable to load post.');
        setLoading(false);
      });
  }, [id]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    setError('');

    try {
      const response = await fetch(`http://localhost:4000/api/posts/${id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          ...getAuthHeader(),
        },
        body: JSON.stringify({ title, content }),
      });
      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.message || 'Unable to save post.');
      }
      navigate(`/posts/${id}`);
    } catch (err) {
      setError(err.message);
    } finally {
      setSaving(false);
    }
  };

  if (loading) return <p className="text-slate-600">Loading post...</p>;

  return (
    <section className="mx-auto max-w-2xl rounded-3xl bg-white p-8 shadow-xl">
      <h1 className="text-3xl font-semibold text-slate-900">Edit Post</h1>
      <form onSubmit={handleSubmit} className="mt-8 space-y-6">
        <label className="block">
          <span className="text-slate-700">Title</span>
          <input
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="mt-2 w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3"
          />
        </label>
        <label className="block">
          <span className="text-slate-700">Content</span>
          <textarea
            value={content}
            onChange={(e) => setContent(e.target.value)}
            rows="8"
            className="mt-2 w-full rounded-3xl border border-slate-200 bg-slate-50 px-4 py-3"
          />
        </label>
        <button
          type="submit"
          disabled={saving}
          className="rounded-2xl bg-indigo-600 px-5 py-3 text-white hover:bg-indigo-700"
        >
          {saving ? 'Saving...' : 'Save Changes'}
        </button>
      </form>
      {error && <Toast message={error} type="error" />}
    </section>
  );
}

export default EditPostPage;
