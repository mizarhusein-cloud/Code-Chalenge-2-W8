// ini adalah buku menu yang dibaca Swagger //

const json = (schema) => ({ content: { 'application/json': { schema } } });

const body = (example) => ({
  required: true,
  ...json({
    type: 'object',
    required: Object.keys(example),
    properties: Object.fromEntries(
      Object.entries(example).map(([key, value]) => [key, { type: 'string', example: value }])
    ),
  }),
});

const DESCRIPTIONS = {
  200: 'Berhasil',
  201: 'Berhasil dibuat',
  400: 'Input kosong atau tidak valid',
  401: 'Belum login, atau token/password salah',
  403: 'Bukan pemilik thread',
  404: 'Data tidak ditemukan',
  500: 'Kesalahan di server',
};

const responses = (...codes) =>
  Object.fromEntries([...codes, 500].map((code) => [code, { description: DESCRIPTIONS[code] }]));

const idParam = (example) => [
  { name: 'id', in: 'path', required: true, schema: { type: 'string' }, example },
];

const loginRequired = [{ bearerAuth: [] }];

const threadBody = body({
  title: 'Bagaimana cara memakai dotenv?',
  content: 'Saya baru belajar backend dan bingung menyembunyikan API key.',
});

module.exports = {
  openapi: '3.0.3',
  info: { title: 'Forum Tanya Jawab API', version: '1.0.0' },
  components: {
    securitySchemes: { bearerAuth: { type: 'http', scheme: 'bearer', bearerFormat: 'JWT' } },
  },
  paths: {
    '/api/auth/register': {
      post: {
        tags: ['Auth'],
        summary: 'Daftar pengguna baru',
        requestBody: body({
          username: 'johndoe',
          email: 'johndoe@example.com',
          password: 'rahasia123',
        }),
        responses: responses(201, 400),
      },
    },
    '/api/auth/login': {
      post: {
        tags: ['Auth'],
        summary: 'Login dan mendapatkan token',
        requestBody: body({ email: 'johndoe@example.com', password: 'rahasia123' }),
        responses: responses(200, 400, 401),
      },
    },
    '/api/users/{id}': {
      get: {
        tags: ['Users'],
        summary: 'Lihat profil publik pengguna',
        parameters: idParam('U001'),
        responses: responses(200, 404),
      },
    },
    '/api/threads': {
      post: {
        tags: ['Threads'],
        summary: 'Buat thread baru',
        security: loginRequired,
        requestBody: threadBody,
        responses: responses(201, 400, 401),
      },
      get: {
        tags: ['Threads'],
        summary: 'Lihat semua thread',
        responses: responses(200),
      },
    },
    '/api/threads/my-threads': {
      get: {
        tags: ['Threads'],
        summary: 'Lihat thread milik sendiri',
        security: loginRequired,
        responses: responses(200, 401),
      },
    },
    '/api/threads/{id}': {
      get: {
        tags: ['Threads'],
        summary: 'Lihat satu thread',
        parameters: idParam('T001'),
        responses: responses(200, 404),
      },
      put: {
        tags: ['Threads'],
        summary: 'Ubah thread milik sendiri',
        security: loginRequired,
        parameters: idParam('T001'),
        requestBody: threadBody,
        responses: responses(200, 400, 401, 403, 404),
      },
      delete: {
        tags: ['Threads'],
        summary: 'Hapus thread milik sendiri',
        security: loginRequired,
        parameters: idParam('T001'),
        responses: responses(200, 401, 403, 404),
      },
    },
  },
};