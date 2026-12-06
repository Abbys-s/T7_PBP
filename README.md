# T7 — Integrasi Express API dengan MongoDB Atlas

Project REST API untuk mengelola data barang menggunakan Express.js, Mongoose, dan MongoDB Atlas. Data disimpan secara persisten di database MongoDB, bukan array sementara di memori.

## 1. Struktur project

```text
T7-Integrasi-Express-MongoDB-Atlas/
├── .env                 # dibuat sendiri, jangan di-commit
├── .env.example         # contoh konfigurasi
├── .gitignore
├── package.json
├── server.js
├── models/
│   └── Item.js
└── routes/
    └── items.js
```

## 2. Persiapan MongoDB Atlas

1. Buka https://www.mongodb.com/cloud/atlas dan masuk/daftar.
2. Buat cluster Free (M0).
3. Buka **Database Access** lalu buat database user dan password.
4. Buka **Network Access** lalu tambahkan IP komputer saat ini. Untuk praktikum sementara, Atlas menyediakan opsi `0.0.0.0/0` (akses dari mana saja); gunakan hanya jika diperlukan dan hapus setelah praktikum.
5. Klik **Connect > Drivers**, pilih Node.js, lalu salin connection string.
6. Ganti `<password>` dengan password database user. Jika password berisi karakter khusus, URL-encode karakter tersebut.
7. Buat database bernama `t7_db` dengan menambahkan `/t7_db` pada connection string.

## 3. Konfigurasi .env

Salin `.env.example`, lalu ubah nama salinannya menjadi `.env`. Isi dengan URI Atlas milik sendiri:

```env
MONGODB_URI=mongodb+srv://USERNAME:PASSWORD@cluster0.xxxxx.mongodb.net/t7_db?retryWrites=true&w=majority
PORT=3000
```

Jangan membagikan isi `.env` karena memuat kredensial database. File `.env` sudah masuk `.gitignore` agar tidak ikut di-commit.

## 4. Instalasi dan menjalankan

Buka folder project ini di VS Code, lalu buka Terminal > New Terminal. Pastikan terminal berada di folder yang berisi `package.json`.

```powershell
npm.cmd install
```

Jalankan server:

```powershell
npm.cmd start
```

Jika koneksi berhasil, terminal menampilkan:

```text
✅ MongoDB Atlas terhubung
🚀 Server berjalan di http://localhost:3000
Tes API: http://localhost:3000/api/items
```

Jangan tutup terminal saat melakukan pengujian.

## 5. Endpoint CRUD

Base URL: `http://localhost:3000`

| Method | Endpoint | Fungsi | Status sukses |
|---|---|---|---|
| GET | `/api/items` | Mengambil semua item | 200 |
| GET | `/api/items/:id` | Mengambil item berdasarkan `_id` | 200 |
| POST | `/api/items` | Menambahkan item | 201 |
| PUT | `/api/items/:id` | Memperbarui item | 200 |
| DELETE | `/api/items/:id` | Menghapus item | 200 |

### Contoh body POST

Postman > Body > raw > JSON:

```json
{
  "nama": "Laptop",
  "harga": 8000000,
  "kategori": "Elektronik"
}
```

### Contoh body PUT

Gunakan `_id` yang didapat dari hasil GET atau POST:

```json
{
  "nama": "Laptop Lenovo",
  "harga": 8500000,
  "kategori": "Elektronik"
}
```

GET, PUT, dan DELETE berdasarkan ID menggunakan nilai `_id` MongoDB, bukan angka 1 atau 2.

## 6. Schema dan model

Model `Item` memiliki field:
- `nama`: String, wajib diisi, otomatis menghapus spasi di awal/akhir.
- `harga`: Number, wajib diisi dan minimal 0.
- `kategori`: String, nilai default `umum`.
- `createdAt` dan `updatedAt`: dibuat dan diperbarui otomatis oleh opsi `timestamps: true`.

MongoDB membuat `_id` otomatis untuk setiap dokumen.

## 7. Error handling

- `400`: format ID, input, atau JSON tidak valid; termasuk validasi schema.
- `404`: item atau endpoint tidak ditemukan.
- `500`: kesalahan server/database.
- `201`: dokumen berhasil dibuat.
- `200`: operasi berhasil.

Setiap operasi database memakai `try-catch`.

## 8. Bukti screenshot yang perlu dikumpulkan

Ambil screenshot asli dari komputer setelah menjalankan project:
1. Terminal yang menampilkan MongoDB Atlas terhubung dan server berjalan.
2. Postman GET semua item.
3. Postman POST item baru dengan respons `201`.
4. Postman PUT item dengan respons `200`.
5. Postman DELETE item dengan respons `200`.
6. MongoDB Atlas > Browse Collections yang memperlihatkan database `t7_db` dan collection `items`.

Pastikan data yang dibuat lewat POST tetap ada setelah server dihentikan dan dijalankan kembali. Ini membuktikan penyimpanan persisten.

## 9. Catatan penting

Project ini sudah disiapkan untuk koneksi MongoDB Atlas, tetapi koneksi nyata belum dapat diuji sebelum pemilik project mengisi kredensial URI Atlas pada file `.env`. Jangan mengunggah atau mengirimkan file `.env` ke orang lain.
