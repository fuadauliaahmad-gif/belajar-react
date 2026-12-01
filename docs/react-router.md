# Dokumentasi React Router di Proyek Ini

Dokumen ini merangkum pola dan fitur **React Router** (`react-router`) yang diterapkan pada aplikasi `belajar-react`.

---

## 1. Setup Dasar (`src/main.jsx`)

Seluruh aplikasi dibungkus oleh `<BrowserRouter>` di `src/main.jsx` agar fitur navigasi berbasis History API browser berjalan tanpa me-refresh halaman (Single Page Application / SPA):

```jsx
<BrowserRouter>
  <App />
</BrowserRouter>
```

Konfigurasi rute kemudian dipisahkan dari `src/App.jsx` ke dalam modul khusus `src/routes/AppRoutes.jsx` agar kode tetap modular dan rapi.

---

## 2. Navigasi & Status Menu Aktif (`src/components/Navbar.jsx`)

Komponen navigasi menggunakan `<NavLink>` alih-alih tag `<a>` atau `<Link>` biasa karena `NavLink` menyediakan parameter `{ isActive }` secara otomatis:

```jsx
<NavLink
  to="/"
  end
  className={({ isActive }) => (isActive ? "menu-aktif" : "")}
>
  Home
</NavLink>
```

- **Properti `to`:** Menentukan path tujuan tanpa reload browser.
- **Properti `end`:** Wajib pada rute akar (`/`). Tanpa `end`, pencocokan *prefix* akan menganggap `/` selalu aktif di halaman lain seperti `/about` atau `/contact`.

---

## 3. Dynamic Route & `useParams()` (`src/pages/ProductDetail.jsx`)

Rute dinamis didaftarkan dengan tanda titik dua (`:id`) di `src/routes/AppRoutes.jsx`:

```jsx
<Route path="/produk/:id" element={<ProductDetail />} />
```

Di dalam `ProductDetail.jsx`, nilai parameter diambil menggunakan hook `useParams()`:

```jsx
const { id } = useParams();
```

> **Catatan penting:** Nilai yang dikembalikan `useParams()` **selalu bertipe `string`** (misalnya `"25"` pada `/produk/25`) karena berasal dari teks URL browser. Jika ingin membandingkan dengan ID angka, konversikan terlebih dahulu menggunakan `Number(id)`.

---

## 4. Nested Routes & `<Outlet />` (`src/pages/dashboard/Dashboard.jsx`)

Rute bersarang memungkinkan satu komponen induk (`Dashboard`) menjadi kerangka tetap bagi beberapa sub-halaman (`Profile` dan `Setting`):

```jsx
<Route path="/dashboard" element={<Dashboard ... />}>
  <Route path="profile" element={<Profile ... />} />
  <Route path="setting" element={<Setting ... />} />
</Route>
```

- **Relative Path:** Anak rute ditulis `path="profile"` (tanpa `/` di depan) sehingga otomatis digabungkan menjadi `/dashboard/profile`.
- **`<Outlet />`:** Ditempatkan di dalam `Dashboard.jsx` sebagai penanda posisi di mana komponen anak (`Profile` atau `Setting`) akan dirender saat URL cocok.

---

## 5. Protected Route & Redirect (`src/components/ProtectedRoute.jsx`)

Untuk mengunci halaman agar hanya bisa dibuka setelah login, digunakan komponen pembungkus `ProtectedRoute`:

```jsx
function ProtectedRoute({ isAuthenticated, children }) {
  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  return children ? children : <Outlet />;
}
```

- Jika `isAuthenticated` bernilai `false`, `<Navigate to="/login" replace />` langsung mengalihkan pengguna ke halaman login dan mengganti entri riwayat browser (`replace`).
- Pada `AppRoutes.jsx`, seluruh halaman aplikasi dibungkus di dalam rute layout `ProtectedRoute`, sehingga hanya `/login` yang terbuka untuk publik.
- Rute lama `/dashboard-old` juga memanfaatkan `<Navigate to="/dashboard" replace />` untuk pengalihan otomatis.

---

## 6. Navigasi Programatik (`useNavigate`)

Untuk berpindah halaman setelah suatu aksi selesai (seperti setelah submit form login atau menekan tombol logout), komponen menggunakan hook `useNavigate()`:

```jsx
const navigate = useNavigate();

// Setelah login berhasil:
navigate("/");

// Setelah logout (replace: true agar tidak kembali lewat tombol Back):
navigate("/login", { replace: true });
```
