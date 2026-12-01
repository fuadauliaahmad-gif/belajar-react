# Belajar React — Portofolio & Aplikasi Web Interaktif

Aplikasi web React berbasis **Vite** yang dibangun sebagai proyek pembelajaran terstruktur mencakup konsep **Komponen & Props**, **State & Effects**, **React Router (Protected, Nested, Dynamic Routes)**, serta **Manajemen & Validasi Form (React Hook Form + Zod)**.

---

## Teknologi yang Digunakan

| Paket / Alat | Versi (di `package.json`) | Fungsi |
| :--- | :--- | :--- |
| **React & React DOM** | `^19.3.1` | Library UI berbasis komponen |
| **Vite** | `^8.3.4` | Bundler & development server cepat |
| **React Router** | `^8.5.1` | Client-side routing (SPA) |
| **React Hook Form** | `^7.92.0` | Manajemen form yang ringan & efisien |
| **Zod** | `^4.6.7` | Deklarasi validation schema |
| **@hookform/resolvers** | `^7.0.5` | Penghubung React Hook Form dengan Zod (`zodResolver`) |
| **ESLint** | `^10.13.0` | Pengecekan kualitas & konsistensi kode |

---

## Struktur Proyek

```text
belajar-react/
├── docs/
│   └── react-router.md            # Dokumentasi implementasi React Router
├── src/
│   ├── components/
│   │   ├── HobiItem.jsx           # Komponen reusable untuk item daftar hobi
│   │   ├── Navbar.jsx             # Navigasi utama + indikator aktif + tombol Logout
│   │   └── ProtectedRoute.jsx     # Guard autentikasi rute
│   ├── pages/
│   │   ├── dashboard/
│   │   │   ├── Dashboard.jsx      # Layout & ringkasan dashboard + <Outlet />
│   │   │   ├── Profile.jsx        # Lihat & edit profil pengguna
│   │   │   └── Setting.jsx        # Pengaturan preferensi & keamanan akun
│   │   ├── form/
│   │   │   ├── FormDasar.jsx      # Form dengan React Hook Form + userSchema (Zod)
│   │   │   └── FormPengguna.jsx   # Form pengguna lengkap (submit async & reset)
│   │   ├── About.jsx              # Halaman profil diri, keahlian, & fokus belajar
│   │   ├── Contact.jsx            # Halaman kontak & form pesan interaktif
│   │   ├── Home.jsx               # Beranda, daftar hobi interaktif, & sapaan
│   │   ├── login.jsx              # Halaman autentikasi (termasuk tombol Isi Demo)
│   │   └── ProductDetail.jsx      # Halaman dynamic route (/produk/:id)
│   ├── routes/
│   │   └── AppRoutes.jsx          # Pengaturan seluruh rute aplikasi
│   ├── schemas/
│   │   └── userSchemas.js         # Skema validasi Zod (userSchema)
│   ├── App.css                    # Styling utama halaman, kartu, form, & navbar
│   ├── App.jsx                    # Komponen induk pengelola state & sesi login
│   ├── index.css                  # Styling dasar root & tema
│   └── main.jsx                   # Entry point (<BrowserRouter>)
├── package.json
└── README.md
```

---

## Fitur Utama

### 1. Autentikasi & Proteksi Rute (`localStorage`)
- **Wajib Login:** Seluruh konten website (kecuali `/login`) dilindungi oleh `ProtectedRoute`. Pengguna yang belum login otomatis diarahkan ke `/login`.
- **Persistensi Sesi:** Status login (`is_auth`) dan data profil (`auth_user`) disimpan di `localStorage`, sehingga me-refresh browser tidak akan menghilangkan sesi aktif (atau tetap bertahan di `/login` jika belum login).
- **Mode Demo Cepat:** Pada halaman `/login`, tersedia tombol **Isi Demo** yang mengisi kredensial pengujian (`fuadaulia` / `demo1234`).
- **Logout Instan:** Tombol **Logout** tersedia di `Navbar` maupun di `Dashboard` untuk menghapus `is_auth` dan mengembalikan pengguna ke `/login`.

### 2. Daftar Rute Aplikasi (`src/routes/AppRoutes.jsx`)

| Rute | Komponen | Akses | Keterangan |
| :--- | :--- | :--- | :--- |
| `/login` | `Login` | Publik | Form login & mode demo |
| `/` | `Home` | Terlindungi | Hero banner, daftar `HobiItem`, input sapaan nama |
| `/about` | `About` | Terlindungi | Bio Fuad Aulia, skill grid, & fokus pembelajaran |
| `/contact` | `Contact` | Terlindungi | Kartu kontak & form kirim pesan |
| `/produk/:id` | `ProductDetail` | Terlindungi | Membaca parameter `:id` via `useParams()` |
| `/form-dasar` | `FormDasar` | Terlindungi | Form nama, email, umur dengan `zodResolver(userSchema)` |
| `/form-pengguna` | `FormPengguna` | Terlindungi | Form validasi Zod dengan simulasi loading & reset |
| `/dashboard` | `Dashboard` | Terlindungi | Ringkasan statistik, pintasan rute, & nested routes |
| `/dashboard/profile` | `Profile` | Terlindungi | Sub-halaman edit profil pengguna |
| `/dashboard/setting` | `Setting` | Terlindungi | Sub-halaman preferensi & ganti kata sandi |
| `/dashboard-old` | `Navigate` | Terlindungi | Redirect otomatis ke `/dashboard` |

*(Penjelasan detail mengenai cara kerja React Router pada proyek ini dapat dibaca di [docs/react-router.md](docs/react-router.md)).*

### 3. Validasi Form dengan React Hook Form & Zod
- **`src/schemas/userSchemas.js`:** Mendefinisikan `userSchema` dengan `z.object()`:
  - `nama`: string minimal 3 karakter (dengan `.trim()`).
  - `email`: validasi format email dengan `z.email()`.
  - `umur`: konversi nilai input HTML string menjadi angka bulat menggunakan `z.coerce.number().int()` dengan rentang 17–100.
- **`src/pages/form/FormDasar.jsx`:** Menghubungkan `useForm` dengan `resolver: zodResolver(userSchema)`, serta menampilkan pesan error per field melalui `formState: { errors }`.
- **`src/pages/form/FormPengguna.jsx`:** Contoh lanjutan yang menambahkan `defaultValues`, status `isSubmitting`, simulasi penyimpanan asinkron, dan tombol `reset()`.

---

## Cara Menjalankan Proyek

1. **Instalasi dependensi:**
   ```bash
   npm install
   ```

2. **Menjalankan server pengembangan (development):**
   ```bash
   npm run dev
   ```
   Buka alamat yang muncul di terminal (biasanya `http://localhost:5173`).

3. **Membangun aplikasi untuk produksi (build):**
   ```bash
   npm run build
   ```

4. **Memeriksa kualitas kode dengan ESLint:**
   ```bash
   npm run lint
   ```
