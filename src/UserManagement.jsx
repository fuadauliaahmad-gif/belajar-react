import { useEffect, useState } from "react";
import {
  getUsers,
  updateUser,
  patchUser,
  deleteUser,
} from "./service/userService";

function UserManagement() {
  const [users, setUsers] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState("");
  const [reload, setReload] = useState(0);
  const [search, setSearch] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState("");

  const [filterName, setFilterName] = useState("all");
  const [sortOrder, setSortOrder] = useState("asc");

  const [submittedSearch, setSubmittrdSearch] = useState("");

  const [editingUser, setEditingUser] = useState(null);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
  });

  const [isSaving, setIsSaving] = useState(false);
  const [operationError, setOperationError] = useState("");
  const [operationMessage, setOperationMessage] = useState("");
  const [processingId, setProcessingId] = useState(null);

  // Debounce pencarian selama 500ms agar filter tidak berjalan di setiap ketukan
  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearch(search);
    }, 500);

    return () => clearTimeout(timer);
  }, [search]);

  // Menyaring pengguna berdasarkan nama atau email
  const filteredUsers = users.filter((user) => {
  const matchesSearch =
    user.name.toLowerCase().includes(keyword) ||
    user.email.toLowerCase().includes(keyword);

  const sortudUsers = [...filteredUsers].sort((a, b) => {
    const nameA = a.name.toLowerCase();
    const nameB = b.name.toLowerCase();
    
    if (sortOrder === "asc") {
      return nameA.localeCompare(nameB);
    }

    return nameB.localeCompare(nameA);
  });

  const matchesFilter =
    filterName === "all" ||
    (filterName === "short" && user.name.length <= 5) ||
    (filterName === "long" && user.name.length > 5);

  return matchesSearch && matchesFilter;
});

  // GET: mengambil data pengguna
  useEffect(() => {
    let isMounted = true;

    const fetchUsers = async () => {
      setIsLoading(true);
      setErrorMessage("");

      try {
        const data = await getUsers();

        if (isMounted) {
          setUsers(Array.isArray(data) ? data : []);
        }
      } catch (error) {
        console.error("GET Error:", error);

        if (isMounted) {
          setErrorMessage("Gagal mengambil data pengguna.");
        }
      } finally {
        if (isMounted) {
          setIsLoading(false);
        }
      }
    };

    fetchUsers();

    return () => {
      isMounted = false;
    };
  }, [reload]);

  // Submit form pencarian langsung tanpa menunggu delay debounce
  const handleSearch = (event) => {
    event.preventDefault();
    setSubmittrdSearch(search);
  };

  // Membuka form edit
  const handleEdit = (user) => {
    setEditingUser(user);

    setFormData({
      name: user.name,
      email: user.email,
      phone: user.phone,
    });

    setOperationError("");
    setOperationMessage("");
  };

  // Mengubah nilai input
  const handleChange = (event) => {
    const { name, value } = event.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  // PUT: mengganti seluruh data pengguna
  const handleUpdate = async (event) => {
    event.preventDefault();

    if (!editingUser) return;

    setIsSaving(true);
    setOperationError("");
    setOperationMessage("");

    try {
      const updatedData = {
        ...editingUser,
        ...formData,
      };

      await updateUser(editingUser.id, updatedData);

      // Memperbarui tampilan lokal
      setUsers((prev) =>
        prev.map((user) =>
          user.id === editingUser.id ? updatedData : user
        )
      );

      setOperationMessage("Data pengguna berhasil diperbarui dengan PUT.");
      setEditingUser(null);
    } catch (error) {
      console.error("PUT Error:", error);
      setOperationError("Gagal memperbarui data pengguna.");
    } finally {
      setIsSaving(false);
    }
  };

  // PATCH: mengubah nama saja
  const handlePatch = async () => {
    if (!editingUser) return;

    if (!formData.name.trim()) {
      setOperationError("Nama tidak boleh kosong.");
      return;
    }

    setIsSaving(true);
    setOperationError("");
    setOperationMessage("");

    try {
      await patchUser(editingUser.id, {
        name: formData.name,
      });

      setUsers((prev) =>
        prev.map((user) =>
          user.id === editingUser.id
            ? { ...user, name: formData.name }
            : user
        )
      );

      setOperationMessage("Nama pengguna berhasil diubah dengan PATCH.");
      setEditingUser(null);
    } catch (error) {
      console.error("PATCH Error:", error);
      setOperationError("Gagal mengubah nama pengguna.");
    } finally {
      setIsSaving(false);
    }
  };

  // DELETE: menghapus pengguna
  const handleDelete = async (user) => {
    const isConfirmed = window.confirm(
      `Yakin ingin menghapus ${user.name}?`
    );

    if (!isConfirmed) return;

    setProcessingId(user.id);
    setOperationError("");
    setOperationMessage("");

    try {
      await deleteUser(user.id);

      setUsers((prev) =>
        prev.filter((item) => item.id !== user.id)
      );

      setOperationMessage(
        `Pengguna ${user.name} berhasil dihapus.`
      );

      if (editingUser?.id === user.id) {
        setEditingUser(null);
      }
    } catch (error) {
      console.error("DELETE Error:", error);
      setOperationError("Gagal menghapus pengguna.");
    } finally {
      setProcessingId(null);
    }
  };

  return (
    <div className="halaman-wrapper">
      <section className="halaman-header">
        <span className="badge-kategori">
          Axios CRUD
        </span>

        <h1 className="halaman-judul">
          Manajemen Pengguna
        </h1>

        <p className="subjudul-halaman">
          Mengelola data pengguna menggunakan REST API.
        </p>
      </section>

      <div
        className="kartu-modern"
        style={{ padding: "24px" }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            flexWrap: "wrap",
            gap: "12px",
            marginBottom: "20px",
          }}
        >
          <h2 style={{ margin: 0 }}>Daftar Pengguna</h2>

          <button
            type="button"
            className="tombol-sekunder"
            onClick={() => setReload((prev) => prev + 1)}
            disabled={isLoading}
          >
            {isLoading ? "Memuat..." : "Muat Ulang 🔄"}
          </button>
        </div>

        <form
          onSubmit={handleSearch}
          style={{
            display: "flex",
            gap: "10px",
            marginBottom: "20px",
            flexWrap: "wrap",
          }}
        >
          <input
            type="text"
            placeholder="Cari nama atau email pengguna..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            style={{
              flex: 1,
              minWidth: "200px",
              padding: "10px 14px",
              borderRadius: "8px",
              border: "1px solid #333",
              backgroundColor: "#171717",
              color: "#f8fafc",
              fontSize: "14px",
            }}
          />

          <button type="submit" className="tombol-utama">
            Cari
          </button>

          {/* Dropdown Sorting */}

          <select
            value={sortOrder}
            onChange={(e) => setSortOrder(e.target.value)}
>
            <option value="asc">Nama A-Z</option>
            <option value="desc">Nama Z-A</option>
</select>

          {search && (
            <button
              type="button"
              className="tombol-sekunder"
              onClick={() => {
                setSearch("");
                setDebouncedSearch("");
                setSubmittrdSearch("");
              }}
            >
              Reset
            </button>
          )}
        </form>

        {operationMessage && (
          <div
            className="alert-sukses"
            role="status"
            style={{ marginBottom: "16px" }}
          >
            {operationMessage}
          </div>
        )}

        {operationError && (
          <div
            className="alert-error"
            role="alert"
            style={{ marginBottom: "16px" }}
          >
            {operationError}
          </div>
        )}

        {editingUser && (
          <form
            onSubmit={handleUpdate}
            className="form-kontak"
            style={{
              padding: "20px",
              marginBottom: "24px",
              border: "1px solid #444",
              borderRadius: "12px",
            }}
          >
            <h3>Edit Pengguna #{editingUser.id}</h3>

            <div className="form-group">
              <label htmlFor="edit-name">Nama</label>
              <input
                id="edit-name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="edit-email">Email</label>
              <input
                id="edit-email"
                name="email"
                type="email"
                value={formData.email}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="edit-phone">Telepon</label>
              <input
                id="edit-phone"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                required
              />
            </div>

            <div style={{ display: "flex", gap: "10px", flexWrap: "wrap" }}>
              <button
                type="submit"
                className="tombol-utama"
                disabled={isSaving}
              >
                {isSaving ? "Menyimpan..." : "Simpan Semua (PUT)"}
              </button>

              <button
                type="button"
                className="tombol-sekunder"
                onClick={handlePatch}
                disabled={isSaving}
              >
                Ubah Nama Saja (PATCH)
              </button>

              <button
                type="button"
                className="tombol-sekunder"
                onClick={() => setEditingUser(null)}
                disabled={isSaving}
              >
                Batal
              </button>
            </div>
          </form>
        )}

        {isLoading && (
          <p role="status">Memuat data pengguna...</p>
        )}

        {!isLoading && errorMessage && (
          <div role="alert" className="alert-error">
            {errorMessage}
          </div>
        )}

        {!isLoading && !errorMessage && users.length === 0 && (
          <p>Belum ada data pengguna.</p>
        )}

        {!isLoading &&
          !errorMessage &&
          users.length > 0 &&
          filteredUsers.length === 0 && (
            <p>Pengguna tidak ditemukan.</p>
          )}

        {!isLoading && !errorMessage && filteredUsers.length > 0 && (
          <div style={{ overflowX: "auto" }}>
            <table
              style={{
                width: "100%",
                borderCollapse: "collapse",
              }}
            >
              <thead>
                <tr
                  style={{
                    borderBottom: "1px solid #333",
                    color: "#94a3b8",
                  }}
                >
                  <th style={{ padding: "12px", textAlign: "left" }}>ID</th>
                  <th style={{ padding: "12px", textAlign: "left" }}>Nama</th>
                  <th style={{ padding: "12px", textAlign: "left" }}>Email</th>
                  <th style={{ padding: "12px", textAlign: "left" }}>Telepon</th>
                  <th style={{ padding: "12px", textAlign: "left" }}>Aksi</th>
                </tr>
              </thead>

              <tbody>
                {sortedUsers.map((user) => (
                  <tr
                    key={user.id}
                    style={{ borderBottom: "1px solid #262626" }}
                  >
                    <td style={{ padding: "12px" }}>{user.id}</td>
                    <td style={{ padding: "12px" }}>{user.name}</td>
                    <td style={{ padding: "12px" }}>{user.email}</td>
                    <td style={{ padding: "12px" }}>{user.phone}</td>

                    <td style={{ padding: "12px" }}>
                      <div style={{ display: "flex", gap: "8px" }}>
                        <button
                          type="button"
                          className="tombol-sekunder"
                          onClick={() => handleEdit(user)}
                          disabled={isSaving || processingId !== null}
                        >
                          Edit
                        </button>

                        <button
                          type="button"
                          className="tombol-sekunder"
                          onClick={() => handleDelete(user)}
                          disabled={processingId !== null || isSaving}
                        >
                          {processingId === user.id
                            ? "Menghapus..."
                            : "Hapus"}
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}

export default UserManagement;
