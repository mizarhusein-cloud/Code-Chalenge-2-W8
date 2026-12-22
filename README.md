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

## Dokumentasi Swagger
Klik angkanya untuk melihat screenshot.

| Endpoint | Berhasil | Gagal |
|---|---|---|
| POST /api/auth/register | [201](screenshots/01-register-201.png) | [400](screenshots/02-register-400.png) |
| POST /api/auth/login | [200](screenshots/03-login-200.png) | [400](screenshots/04-login-400.png), [401](screenshots/05-login-401.png) |
| GET /api/users/:id | [200](screenshots/06-get-user-200.png) | [404](screenshots/07-get-user-404.png) |
| POST /api/threads | [201](screenshots/08-create-thread-201.png) | [400](screenshots/09-create-thread-400.png), [401](screenshots/10-create-thread-401.png) |
| GET /api/threads | [200](screenshots/11-get-all-threads-200.png) | - |
| GET /api/threads/my-threads | [200](screenshots/12-my-threads-200.png) | [401](screenshots/13-my-threads-401.png) |
| GET /api/threads/:id | [200](screenshots/14-get-thread-200.png) | [404](screenshots/15-get-thread-404.png) |
| PUT /api/threads/:id | [200](screenshots/16-update-thread-200.png) | [400](screenshots/17-update-thread-400.png), [401](screenshots/18-update-thread-401.png), [403](screenshots/19-update-thread-403.png), [404](screenshots/20-update-thread-404.png) |
| DELETE /api/threads/:id | [200](screenshots/24-delete-thread-200.png) | [401](screenshots/21-delete-thread-401.png), [403](screenshots/22-delete-thread-403.png), [404](screenshots/23-delete-thread-404.png) |

`GET /api/threads` terbuka untuk umum dan tidak menerima input, jadi tidak punya contoh error 4xx.
