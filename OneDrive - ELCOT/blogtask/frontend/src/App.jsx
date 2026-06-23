import { Routes, Route, Navigate } from 'react-router-dom';
import { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import HomePage from './pages/HomePage';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import CreatePostPage from './pages/CreatePostPage';
import EditPostPage from './pages/EditPostPage';
import PostDetailsPage from './pages/PostDetailsPage';
import DashboardPage from './pages/DashboardPage';
import { AuthContext } from './context/AuthContext';
import { getStoredUser } from './utils/auth';

function App() {
  const [user, setUser] = useState(getStoredUser());

  useEffect(() => {
    const storedUser = getStoredUser();
    setUser(storedUser);
  }, []);

  const handleLogin = (user, token) => {
    localStorage.setItem('blog_user', JSON.stringify({ user, token }));
    setUser({ user, token });
  };

  const handleLogout = () => {
    localStorage.removeItem('blog_user');
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, onLogin: handleLogin, onLogout: handleLogout }}>
      <div className="min-h-screen">
        <Navbar />
        <main className="container mx-auto px-4 py-8">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/login" element={<LoginPage />} />
            <Route path="/register" element={<RegisterPage />} />
            <Route path="/create" element={user ? <CreatePostPage /> : <Navigate to="/login" />} />
            <Route path="/edit/:id" element={user ? <EditPostPage /> : <Navigate to="/login" />} />
            <Route path="/posts/:id" element={<PostDetailsPage />} />
            <Route path="/dashboard" element={user ? <DashboardPage /> : <Navigate to="/login" />} />
          </Routes>
        </main>
      </div>
    </AuthContext.Provider>
  );
}

export default App;
