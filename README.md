# Forum Tanya Jawab API

REST API forum sederhana memakai Node.js, Express, dan SQLite.

## Cara menjalankan
1. Pasang Node.js versi 22 atau lebih.
2. Jalankan `npm install`.
3. Salin `.env.example` menjadi `.env`, lalu isi `JWT_SECRET`.
4. Jalankan `npm run dev`.
5. Buka http://localhost:3000/api-docs untuk Swagger.

## Endpoint
| Method | Alamat | Kegunaan | Login |
|---|---|---|---|
| POST | /api/auth/register | Daftar | Tidak |
| POST | /api/auth/login | Login, mendapat token | Tidak |
| GET | /api/users/:id | Profil publik | Tidak |
| POST | /api/threads | Buat thread | Ya |
| GET | /api/threads | Semua thread | Tidak |
| GET | /api/threads/my-threads | Thread sendiri | Ya |
| GET | /api/threads/:id | Satu thread | Tidak |
| PUT | /api/threads/:id | Ubah (pemilik saja) | Ya |
| DELETE | /api/threads/:id | Hapus (pemilik saja) | Ya |

## Relasi database
Satu user bisa punya banyak thread (one-to-many) lewat `threads.user_id`.

## Dokumentasi
Screenshot Swagger ada di folder `screenshots`.