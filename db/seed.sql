-- Tracks
INSERT INTO tracks (name, duration_ms) VALUES
('Track 1', 180000),
('Track 2', 210000),
('Track 3', 195000),
('Track 4', 240000),
('Track 5', 170000),
('Track 6', 200000),
('Track 7', 185000),
('Track 8', 220000),
('Track 9', 160000),
('Track 10', 230000)
ON CONFLICT DO NOTHING;

-- Users (password = "password")
INSERT INTO users (username, password) VALUES
('alice', 'ALICE_HASH_HERE'),
('bob', 'BOB_HASH_HERE')
ON CONFLICT DO NOTHING;

-- Playlists
INSERT INTO playlists (name, description, user_id) VALUES
('Alice Hits', 'My favorite songs', 1),
('Bob Vibes', 'Chill playlist', 2)
ON CONFLICT DO NOTHING;

-- Playlist tracks
INSERT INTO playlists_tracks (playlist_id, track_id) VALUES
(1,1),(1,2),(1,3),(1,4),(1,5),
(2,6),(2,7),(2,8),(2,9),(2,10)
ON CONFLICT DO NOTHING;
