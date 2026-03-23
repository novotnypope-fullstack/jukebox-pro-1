import pool from './index.js';
import bcrypt from 'bcryptjs';

(async () => {
  try {
    // Clear existing data
    await pool.query('DELETE FROM playlists_tracks');
    await pool.query('DELETE FROM playlists');
    await pool.query('DELETE FROM tracks');
    await pool.query('DELETE FROM users');

    // Insert tracks
    await pool.query(`
      INSERT INTO tracks (name, duration_ms) VALUES
      ('Track 1', 180000), ('Track 2', 210000), ('Track 3', 195000),
      ('Track 4', 240000), ('Track 5', 170000), ('Track 6', 200000),
      ('Track 7', 185000), ('Track 8', 220000), ('Track 9', 160000),
      ('Track 10', 230000)
    `);

    // Hash passwords and insert users
    const aliceHash = await bcrypt.hash('password', 10);
    const bobHash = await bcrypt.hash('password', 10);

    await pool.query(
      'INSERT INTO users (username, password) VALUES ($1, $2), ($3, $4)',
      ['alice', aliceHash, 'bob', bobHash]
    );

    // Insert playlists
    await pool.query(`
      INSERT INTO playlists (name, description, user_id) VALUES
      ('Alice Hits', 'My favorite songs', 1),
      ('Bob Vibes', 'Chill playlist', 2)
    `);

    // Insert playlist tracks
    await pool.query(`
      INSERT INTO playlists_tracks (playlist_id, track_id) VALUES
      (1,1),(1,2),(1,3),(1,4),(1,5),
      (2,6),(2,7),(2,8),(2,9),(2,10)
    `);

    console.log('Database seeded with users alice/password and bob/password!');
    await pool.end();
  } catch (err) {
    console.error('Seed error:', err);
    process.exit(1);
  }
})();
