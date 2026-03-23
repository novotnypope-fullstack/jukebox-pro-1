import express from 'express';
import pool from '../db/index.js';
import auth from '../middleware/auth.js';
const router = express.Router();
router.get('/', async (req, res) => {
  const result = await pool.query('SELECT * FROM tracks');
  res.json(result.rows);
});
router.get('/:id', async (req, res) => {
  const result = await pool.query('SELECT * FROM tracks WHERE id = $1', [req.params.id]);
  if (result.rows.length === 0) return res.status(404).json({ error: 'Track not found' });
  res.json(result.rows[0]);
});
router.get('/:id/playlists', auth, async (req, res) => {
  const trackCheck = await pool.query('SELECT 1 FROM tracks WHERE id = $1', [req.params.id]);
  if (trackCheck.rows.length === 0) return res.status(404).json({ error: 'Track not found' });
  const result = await pool.query(`SELECT p.* FROM playlists p JOIN playlists_tracks pt ON p.id = pt.playlist_id WHERE pt.track_id = $1 AND p.user_id = $2`, [req.params.id, req.user.id]);
  res.json(result.rows);
});
export default router;
