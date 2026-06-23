import { useEffect, useState } from 'react';
import PostCard from '../components/PostCard';
import Toast from '../components/Toast';

function HomePage() {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetch('http://localhost:4000/api/posts')
      .then((res) => res.json())
      .then((data) => {
        setPosts(data);
        setLoading(false);
      })
      .catch(() => {
        setError('Unable to load posts.');
        setLoading(false);
      });
  }, []);

  return (
    <section>
      <div className="mb-6 flex items-center justify-between gap-4">
        <div>
          <p className="text-indigo-600 uppercase tracking-[0.3em]">Blog</p>
          <h1 className="mt-4 text-4xl font-bold text-slate-900">Latest posts from the community</h1>
          <p className="mt-3 text-slate-600">Read fresh stories, manage your own posts, and join the discussion.</p>
        </div>
      </div>

      {loading && <p className="text-slate-600">Loading posts...</p>}
      {error && <Toast message={error} type="error" />}
      <div className="grid gap-6 md:grid-cols-2">
        {posts.map((post) => (
          <PostCard key={post.id} post={post} />
        ))}
      </div>
    </section>
  );
}

export default HomePage;
