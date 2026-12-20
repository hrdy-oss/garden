CREATE TABLE IF NOT EXISTS gallery_items (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  title TEXT NOT NULL,
  caption TEXT NOT NULL DEFAULT '',
  image_url TEXT NOT NULL,
  category TEXT NOT NULL DEFAULT 'details' CHECK (category IN ('foliage', 'flowers', 'trees', 'details')),
  ratio TEXT NOT NULL DEFAULT 'landscape' CHECK (ratio IN ('portrait', 'landscape', 'square')),
  illustrative INTEGER NOT NULL DEFAULT 0 CHECK (illustrative IN (0, 1)),
  created_at TEXT NOT NULL DEFAULT (datetime('now')),
  updated_at TEXT NOT NULL DEFAULT (datetime('now'))
);

INSERT INTO gallery_items (title, caption, image_url, category, ratio, illustrative) VALUES
('Pola hijau', 'Daun bertumpuk di tempat teduh.', 'https://images.unsplash.com/photo-1518531933037-91b2f5f229cc?auto=format&fit=crop&w=1200&q=82', 'foliage', 'portrait', 1),
('Mengejar cahaya', 'Bunga kuning mekar di bawah langit cerah.', 'https://images.unsplash.com/photo-1490750967868-88aa4486c946?auto=format&fit=crop&w=1200&q=82', 'flowers', 'landscape', 1),
('Di bawah pohon', 'Cahaya pagi menembus pohon-pohon tinggi.', 'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?auto=format&fit=crop&w=1600&q=82', 'trees', 'portrait', 1),
('Tahan banting', 'Kaktus yang menyimpan air di batangnya.', 'https://images.unsplash.com/photo-1459411552884-841db9b3cc2a?auto=format&fit=crop&w=1000&q=82', 'details', 'portrait', 1),
('Di dalam rumah kaca', 'Daun tropis lebat yang tumbuh mencari cahaya.', 'https://images.unsplash.com/photo-1470058869958-2a77ade41c02?auto=format&fit=crop&w=1600&q=82', 'foliage', 'landscape', 1),
('Pohon yang lebar', 'Tajuk pohon yang dibentuk matahari dan angin.', 'https://images.unsplash.com/photo-1502082553048-f009c37129b9?auto=format&fit=crop&w=1200&q=82', 'trees', 'landscape', 1),
('Dekat jendela', 'Monstera di sudut yang terang.', 'https://images.unsplash.com/photo-1545241047-6083a3684587?auto=format&fit=crop&w=1200&q=82', 'foliage', 'portrait', 1),
('Mekar lembut', 'Setangkai tulip merah muda.', 'https://images.unsplash.com/photo-1520763185298-1b434c919102?auto=format&fit=crop&w=1000&q=82', 'flowers', 'portrait', 1),
('Mulai dari tanah', 'Tanah, kompos, dan sekop siap untuk menanam.', 'https://images.unsplash.com/photo-1416879595882-3373a0480b5b?auto=format&fit=crop&w=1200&q=82', 'details', 'landscape', 1),
('Daun pakis', 'Tekstur daun pakis dari dekat.', 'https://images.unsplash.com/photo-1497250681960-ef046c08a56e?auto=format&fit=crop&w=1200&q=82', 'foliage', 'landscape', 1),
('Merah muda tropis', 'Kembang sepatu mekar di bawah sinar matahari.', 'https://images.pexels.com/photos/10147783/pexels-photo-10147783.jpeg?auto=compress&cs=tinysrgb&w=1400', 'flowers', 'portrait', 1),
('Rak tanaman', 'Tanaman pot yang membuat sudut jadi hijau.', 'https://images.unsplash.com/photo-1521334884684-d80222895322?auto=format&fit=crop&w=1200&q=82', 'foliage', 'portrait', 1);
