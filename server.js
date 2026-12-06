require('dotenv').config();

const express = require('express');
const mongoose = require('mongoose');
const itemsRouter = require('./routes/items');

const app = express();
const PORT = process.env.PORT || 3000;
const MONGODB_URI = process.env.MONGODB_URI;

app.use(express.json());

// Endpoint informasi untuk mengecek server.
app.get('/', (req, res) => {
  res.status(200).json({
    sukses: true,
    pesan: 'REST API T7 aktif',
    database: mongoose.connection.readyState === 1 ? 'terhubung' : 'belum terhubung',
    endpoint: {
      GET_semua: 'GET /api/items',
      GET_id: 'GET /api/items/:id',
      POST: 'POST /api/items',
      PUT: 'PUT /api/items/:id',
      DELETE: 'DELETE /api/items/:id'
    }
  });
});

app.use('/api/items', itemsRouter);

// Endpoint yang tidak ditemukan.
app.use((req, res) => {
  res.status(404).json({
    sukses: false,
    pesan: 'Endpoint tidak ditemukan'
  });
});

// Error handler terpusat, termasuk JSON yang tidak valid.
app.use((err, req, res, next) => {
  if (err instanceof SyntaxError && err.status === 400 && 'body' in err) {
    return res.status(400).json({
      sukses: false,
      pesan: 'Format JSON tidak valid'
    });
  }

  console.error('Terjadi kesalahan:', err);
  res.status(err.status || 500).json({
    sukses: false,
    pesan: err.message || 'Terjadi kesalahan pada server'
  });
});

async function startServer() {
  if (!MONGODB_URI) {
    console.error('MONGODB_URI belum diatur. Buat file .env berdasarkan .env.example.');
    process.exit(1);
  }

  try {
    await mongoose.connect(MONGODB_URI);
    console.log('✅ MongoDB Atlas terhubung');

    app.listen(PORT, () => {
      console.log(`🚀 Server berjalan di http://localhost:${PORT}`);
      console.log(`Tes API: http://localhost:${PORT}/api/items`);
    });
  } catch (err) {
    console.error('❌ Gagal koneksi MongoDB:', err.message);
    process.exit(1);
  }
}

startServer();
