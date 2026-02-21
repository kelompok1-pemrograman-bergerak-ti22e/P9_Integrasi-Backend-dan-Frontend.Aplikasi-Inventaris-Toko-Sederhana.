const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');

const app = express();
const PORT = 3000;

// --- KONFIGURASI CORS (Hanya izinkan Ionic di port 8100) ---
const corsOptions = {
  origin: 'http://localhost:8100', // ✅ IZINKAN APLIKASI IONIC
  optionsSuccessStatus: 200
};

app.use(cors(corsOptions));
app.use(bodyParser.json());

// --- DATA DUMMY (ARRAY) ---
let inventarisToko = [
  { id: 1, nama_barang: 'Beras 5kg', harga: 65000 },
  { id: 2, nama_barang: 'Minyak Goreng 1L', harga: 14000 },
  { id: 3, nama_barang: 'Gula Pasir 1kg', harga: 12000 }
];

// --- ENDPOINT GET: Melihat semua barang ---
app.get('/api/barang', (req, res) => {
  console.log('📤 GET /api/barang - Mengirim data barang');
  res.json(inventarisToko);
});

// --- ENDPOINT POST: Menambah barang baru ---
app.post('/api/barang', (req, res) => {
  const dataBaru = req.body;
  
  // Validasi input
  if (!dataBaru.nama_barang || !dataBaru.harga) {
    return res.status(400).json({ 
      pesan: 'Nama barang dan harga harus diisi!' 
    });
  }

  // Buat ID unik (gunakan timestamp)
  dataBaru.id = Date.now();
  
  // Tambahkan ke array
  inventarisToko.push(dataBaru);
  
  console.log('📥 POST /api/barang - Data baru:', dataBaru);
  
  // Kirim response sukses
  res.status(201).json({ 
    pesan: 'Barang berhasil ditambahkan!', 
    data: dataBaru 
  });
});

// --- JALANKAN SERVER ---
app.listen(PORT, () => {
  console.log(`
  =================================
  🚀 SERVER INVENTARIS TOKO BERJALAN!
  📍 Port: http://localhost:${PORT}
  📦 GET:  http://localhost:${PORT}/api/barang
  📦 POST: http://localhost:${PORT}/api/barang
  🔒 CORS: Hanya http://localhost:8100 yang diizinkan
  =================================
  `);
});