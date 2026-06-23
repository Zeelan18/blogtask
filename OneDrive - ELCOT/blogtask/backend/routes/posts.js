const express = require('express');
const { db } = require('../db');
const { authMiddleware } = require('../middleware/auth');

const router = express.Router();

router.get('/posts', (req, res) => {
  const query = `
    SELECT posts.*, users.name as author_name
    FROM posts
    JOIN users ON users.id = posts.user_id
    ORDER BY datetime(posts.created_at) DESC
  `;
  db.all(query, [], (err, rows) => {
    if (err) return res.status(500).json({ message: 'Failed to load posts.' });
    res.json(rows);
  });
});

router.get('/posts/:id', (req, res) => {
  const query = `
    SELECT posts.*, users.name as author_name, users.id as author_id
    FROM posts
    JOIN users ON users.id = posts.user_id
    WHERE posts.id = ?
  `;
  db.get(query, [req.params.id], (err, post) => {
    if (err) return res.status(500).json({ message: 'Failed to load post.' });
    if (!post) return res.status(404).json({ message: 'Post not found.' });
    res.json(post);
  });
});

router.post('/posts', authMiddleware, (req, res) => {
  const { title, content } = req.body;
  if (!title || !content) {
    return res.status(400).json({ message: 'Title and content are required.' });
  }

  const insert = `INSERT INTO posts (title, content, user_id) VALUES (?, ?, ?)`;
  db.run(insert, [title, content, req.user.id], function (err) {
    if (err) return res.status(500).json({ message: 'Failed to create post.' });
    res.json({ id: this.lastID, title, content, user_id: req.user.id });
  });
});

router.put('/posts/:id', authMiddleware, (req, res) => {
  const { title, content } = req.body;
  const postId = req.params.id;

  db.get('SELECT user_id FROM posts WHERE id = ?', [postId], (err, post) => {
    if (err) return res.status(500).json({ message: 'Failed to update post.' });
    if (!post) return res.status(404).json({ message: 'Post not found.' });
    if (post.user_id !== req.user.id) {
      return res.status(403).json({ message: 'You may only edit your own posts.' });
    }

    const update = `UPDATE posts SET title = ?, content = ? WHERE id = ?`;
    db.run(update, [title, content, postId], (updateErr) => {
      if (updateErr) return res.status(500).json({ message: 'Failed to update post.' });
      res.json({ id: Number(postId), title, content, user_id: req.user.id });
    });
  });
});

router.delete('/posts/:id', authMiddleware, (req, res) => {
  const postId = req.params.id;

  db.get('SELECT user_id FROM posts WHERE id = ?', [postId], (err, post) => {
    if (err) return res.status(500).json({ message: 'Failed to delete post.' });
    if (!post) return res.status(404).json({ message: 'Post not found.' });
    if (post.user_id !== req.user.id) {
      return res.status(403).json({ message: 'You may only delete your own posts.' });
    }

    db.run('DELETE FROM posts WHERE id = ?', [postId], (deleteErr) => {
      if (deleteErr) return res.status(500).json({ message: 'Failed to delete post.' });
      res.json({ message: 'Post deleted.' });
    });
  });
});

module.exports = router;
