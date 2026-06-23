const express = require('express');
const { db } = require('../db');
const { authMiddleware } = require('../middleware/auth');

const router = express.Router();

router.get('/comments/:postId', (req, res) => {
  const query = `
    SELECT comments.*, users.name as author_name
    FROM comments
    JOIN users ON users.id = comments.user_id
    WHERE comments.post_id = ?
    ORDER BY datetime(comments.created_at) ASC
  `;
  db.all(query, [req.params.postId], (err, rows) => {
    if (err) return res.status(500).json({ message: 'Failed to load comments.' });
    res.json(rows);
  });
});

router.post('/comments', authMiddleware, (req, res) => {
  const { post_id, comment } = req.body;
  if (!post_id || !comment) {
    return res.status(400).json({ message: 'Post ID and comment are required.' });
  }

  const insert = `INSERT INTO comments (post_id, user_id, comment) VALUES (?, ?, ?)`;
  db.run(insert, [post_id, req.user.id, comment], function (err) {
    if (err) return res.status(500).json({ message: 'Failed to create comment.' });
    res.json({ id: this.lastID, post_id, user_id: req.user.id, comment });
  });
});

router.delete('/comments/:id', authMiddleware, (req, res) => {
  const commentId = req.params.id;

  db.get('SELECT user_id FROM comments WHERE id = ?', [commentId], (err, comment) => {
    if (err) return res.status(500).json({ message: 'Failed to delete comment.' });
    if (!comment) return res.status(404).json({ message: 'Comment not found.' });
    if (comment.user_id !== req.user.id) {
      return res.status(403).json({ message: 'You may only delete your own comments.' });
    }

    db.run('DELETE FROM comments WHERE id = ?', [commentId], (deleteErr) => {
      if (deleteErr) return res.status(500).json({ message: 'Failed to delete comment.' });
      res.json({ message: 'Comment deleted.' });
    });
  });
});

module.exports = router;
