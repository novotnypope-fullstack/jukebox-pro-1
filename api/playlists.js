import express from 'express';
import pool from '../db/index.js';
import auth from '../middleware/auth.js';
const router = express.Router();
router.use(auth);
router.get('/', async (req, res) => {
  const result = await pool.query('SELECT * FROM playlists WHERE user_id = $1', [req.user.id]);
  res.json(result.rows);
});
router.post('/', async (req, res) => {
  const { name, description } = req.body;
  const result = await pool.query('INSERT INTO playlists (name, description, user_id) VALUES ($1, $2, $3) RETURNING *', [name, description, req.user.id]);
  res.status(201).json(result.rows[0]);
});
router.get('/:id', async (req, res) => {
  const playlistResult = await pool.query('SELECT * FROM playlists WHERE id = $1 AND user_id = $2', [req.params.id, req.user.id]);
  if (playlistResult.rows.length === 0) return res.status(403).json({ error: 'Forbidden' });
  const tracksResult = await pool.query('SELECT t.* FROM tracks t JOIN playlists_tracks pt ON t.id = pt.track_id WHERE pt.playlist_id = $1', [req.params.id]);
  const playlist = playlistResult.rows[0];
  playlist.tracks = tracksResult.rows;
  res.json(playlist);
});
router.get('/:id/tracks', async (req, res) => {
  const owns = await pool.query('SELECT 1 FROM playlists WHERE id = $1 AND user_id = $2', [req.params.id, req.user.id]);
  if (owns.rows.length === 0) return res.status(403).json({ error: 'Forbidden' });
  const result = await pool.query('SELECT t.* FROM tracks t JOIN playlists_tracks pt ON t.id = pt.track_id WHERE pt.playlist_id = $1', [req.params.id]);
  res.json(result.rows);
});
router.post('/:id/tracks', async (req, res) => {
  const owns = await pool.query('SELECT 1 FROM playlists WHERE id = $1 AND user_id = $2', [req.params.id, req.user.id]);
  if (owns.rows.length === 0) return res.status(403).json({ error: 'Forbidden' });
  const { trackId } = req.body;
  await pool.query('INSERT INTO playlists_tracks (playlist_id, track_id) VALUES ($1, $2) ON CONFLICT DO NOTHING', [req.params.id, trackId]);
  res.status(201).json({ message: 'Track added' });
});
export default router;
