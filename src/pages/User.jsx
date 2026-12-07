import { useEffect, useState } from "react";
import api from "../service/api";

function Users() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const getUsers = async () => {
      try {
        const response = await api.get("/users");

        setUsers(response.data);
      } catch (err) {
        setError("Gagal mengambil data pengguna.");
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    getUsers();
  }, []);

  return (
    <div className="halaman-wrapper">
      <section className="halaman-header">
        <span className="badge-kategori">Axios GET</span>
        <h1 className="halaman-judul">Daftar Pengguna</h1>
        <p className="subjudul-halaman">
          Mengambil daftar pengguna dari REST API JSONPlaceholder.
        </p>
      </section>

      {loading && (
        <div className="kartu-modern" style={{ textAlign: "center" }}>
          <p style={{ color: "#cbd5e1", margin: 0 }}>⏳ Memuat data...</p>
        </div>
      )}

      {error && (
        <div className="alert-error" role="alert">
          ⚠️ {error}
        </div>
      )}

      {!loading && !error && (
        <div className="skills-grid">
          {users.map((user) => (
            <div key={user.id} className="kartu-modern">
              <h3 style={{ margin: "0 0 6px", color: "#f8fafc", fontSize: "17px" }}>
                {user.name}
              </h3>
              <p style={{ margin: 0, color: "#94a3b8", fontSize: "14px" }}>
                {user.email}
              </p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default Users;
