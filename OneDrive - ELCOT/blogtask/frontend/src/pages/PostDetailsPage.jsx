import { useEffect, useState, useContext } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import { getAuthHeader } from '../utils/auth';
import Toast from '../components/Toast';

function PostDetailsPage() {
  const { id } = useParams();
  const [post, setPost] = useState(null);
  const [comments, setComments] = useState([]);
  const [commentText, setCommentText] = useState('');
  const [loading, setLoading] = useState(true);
  const [commentLoading, setCommentLoading] = useState(false);
  const [error, setError] = useState('');
  const [commentError, setCommentError] = useState('');
  const { user } = useContext(AuthContext);
  const navigate = useNavigate();

  useEffect(() => {
    const load = async () => {
      try {
        const postRes = await fetch(`http://localhost:4000/api/posts/${id}`);
        const postData = await postRes.json();
        setPost(postData);
        const commentRes = await fetch(`http://localhost:4000/api/comments/${id}`);
        const commentsData = await commentRes.json();
        setComments(commentsData);
      } catch (err) {
        setError('Failed to load post details.');
      } finally {
        setLoading(false);
      }
    };
    load();
  }, [id]);

  const handleCommentSubmit = async (e) => {
    e.preventDefault();
    if (!commentText.trim()) return;
    setCommentLoading(true);
    setCommentError('');

    try {
      const response = await fetch('http://localhost:4000/api/comments', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          ...getAuthHeader(),
        },
        body: JSON.stringify({ post_id: Number(id), comment: commentText }),
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.message || 'Unable to add comment.');
      setComments((prev) => [...prev, { ...data, author_name: user.user.name, created_at: new Date().toISOString() }]);
      setCommentText('');
    } catch (err) {
      setCommentError(err.message);
    } finally {
      setCommentLoading(false);
    }
  };

  const handleDeleteComment = async (commentId) => {
    try {
      const response = await fetch(`http://localhost:4000/api/comments/${commentId}`, {
        method: 'DELETE',
        headers: getAuthHeader(),
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.message || 'Unable to delete comment.');
      setComments((prev) => prev.filter((comment) => comment.id !== commentId));
    } catch (err) {
      setCommentError(err.message);
    }
  };

  const handleDeletePost = async () => {
    try {
      const response = await fetch(`http://localhost:4000/api/posts/${id}`, {
        method: 'DELETE',
        headers: getAuthHeader(),
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.message || 'Unable to delete post.');
      navigate('/');
    } catch (err) {
      setError(err.message);
    }
  };

  if (loading) return <p className="text-slate-600">Loading post details...</p>;
  if (error) return <Toast message={error} type="error" />;

  return (
    <section className="mx-auto max-w-4xl space-y-6">
      <div className="rounded-3xl bg-white p-8 shadow-xl">
        <div className="flex flex-wrap items-center justify-between gap-4 text-slate-500">
          <span>{post.author_name}</span>
          <span>{new Date(post.created_at).toLocaleDateString()}</span>
        </div>
        <h1 className="mt-4 text-4xl font-bold text-slate-900">{post.title}</h1>
        <p className="mt-5 text-slate-700 whitespace-pre-line">{post.content}</p>

        {user?.user?.id === post.author_id && (
          <div className="mt-6 flex flex-wrap gap-3">
            <button
              onClick={() => navigate(`/edit/${post.id}`)}
              className="rounded-2xl bg-indigo-600 px-5 py-3 text-white hover:bg-indigo-700"
            >
              Edit Post
            </button>
            <button
              onClick={handleDeletePost}
              className="rounded-2xl bg-rose-500 px-5 py-3 text-white hover:bg-rose-600"
            >
              Delete Post
            </button>
          </div>
        )}
      </div>

      <div className="space-y-4 rounded-3xl bg-white p-8 shadow-xl">
        <div className="flex items-center justify-between">
          <h2 className="text-2xl font-semibold text-slate-900">Comments</h2>
          <span className="text-sm text-slate-500">{comments.length} total</span>
        </div>

        {user ? (
          <form onSubmit={handleCommentSubmit} className="space-y-4">
            <textarea
              value={commentText}
              onChange={(e) => setCommentText(e.target.value)}
              rows="4"
              placeholder="Write a comment..."
              className="w-full rounded-3xl border border-slate-200 bg-slate-50 px-4 py-3"
            />
            <button
              type="submit"
              disabled={commentLoading}
              className="rounded-2xl bg-indigo-600 px-5 py-3 text-white hover:bg-indigo-700"
            >
              {commentLoading ? 'Posting...' : 'Post Comment'}
            </button>
          </form>
        ) : (
          <p className="text-slate-600">Login to add a comment.</p>
        )}

        {commentError && <Toast message={commentError} type="error" />}

        {comments.map((comment) => (
          <div key={comment.id} className="rounded-3xl border border-slate-200 p-5">
            <div className="flex items-center justify-between gap-4 text-slate-500">
              <span>{comment.author_name}</span>
              <span>{new Date(comment.created_at).toLocaleDateString()}</span>
            </div>
            <p className="mt-3 text-slate-700">{comment.comment}</p>
            {user?.user?.id === comment.user_id && (
              <button
                onClick={() => handleDeleteComment(comment.id)}
                className="mt-3 text-sm text-rose-600 hover:text-rose-700"
              >
                Delete
              </button>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}

export default PostDetailsPage;
