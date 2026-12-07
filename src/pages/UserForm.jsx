import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { userSchema } from "../schemas/userSchemas";
import { createUser } from "../service/userService";

function FieldError({ error }) {
  if (!error) return null;
  return (
    <p style={{ color: "#ef4444", fontSize: "13px", margin: "4px 0 0" }}>
      {error.message}
    </p>
  );
}

function UserForm() {
  const [successMessage, setSuccessMessage] = useState("");
  const [errorMessage, setErrorMessage] = useState("");

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: zodResolver(userSchema),
    defaultValues: {
      nama: "",
      email: "",
      umur: "",
      alamat: "",
      nomorTelepon: "",
    },
  });

  const onSubmit = async (data) => {
    setSuccessMessage("");
    setErrorMessage("");

    try {
      const result = await createUser(data);

      console.log("Response API:", result);

      setSuccessMessage("Pengguna berhasil ditambahkan!");
      reset();
    } catch (error) {
      console.error("POST Error:", error);

      setErrorMessage(
        "Gagal mengirim data pengguna. Silakan coba lagi."
      );
    }
  };

  return (
    <div className="halaman-wrapper">
      <section className="halaman-header">
        <span className="badge-kategori">Axios POST + Zod</span>
        <h1 className="halaman-judul">Form Pengguna (API)</h1>
        <p className="subjudul-halaman">
          Kirim data pengguna tervalidasi ke REST API menggunakan Axios.
        </p>
      </section>

      <div className="kartu-modern" style={{ maxWidth: "520px", margin: "0 auto", padding: "30px" }}>
        {successMessage && (
          <div className="alert-sukses" role="status" style={{ marginBottom: "20px" }}>
            ✅ <strong>{successMessage}</strong>
          </div>
        )}

        {errorMessage && (
          <div className="alert-error" role="alert" style={{ marginBottom: "20px" }}>
            ⚠️ {errorMessage}
          </div>
        )}

        <form onSubmit={handleSubmit(onSubmit)} className="form-kontak" noValidate>
          <div className="form-group">
            <label htmlFor="user-nama">Nama</label>
            <input
              id="user-nama"
              type="text"
              placeholder="Masukkan nama"
              {...register("nama")}
            />
            <FieldError error={errors.nama} />
          </div>

          <div className="form-group">
            <label htmlFor="user-email">Email</label>
            <input
              id="user-email"
              type="email"
              placeholder="Masukkan email"
              {...register("email")}
            />
            <FieldError error={errors.email} />
          </div>

          <div className="form-group">
            <label htmlFor="user-umur">Umur</label>
            <input
              id="user-umur"
              type="number"
              placeholder="Masukkan umur"
              {...register("umur")}
            />
            <FieldError error={errors.umur} />
          </div>

          <div className="form-group">
            <label htmlFor="user-alamat">Alamat</label>
            <textarea
              id="user-alamat"
              rows="3"
              placeholder="Masukkan alamat"
              {...register("alamat")}
            />
            <FieldError error={errors.alamat} />
          </div>

          <div className="form-group">
            <label htmlFor="user-telepon">Nomor Telepon</label>
            <input
              id="user-telepon"
              type="tel"
              placeholder="Contoh: 081234567890"
              {...register("nomorTelepon")}
            />
            <FieldError error={errors.nomorTelepon} />
          </div>

          <button
            type="submit"
            className="tombol-utama tombol-kirim"
            disabled={isSubmitting}
          >
            {isSubmitting ? "Mengirim..." : "Tambah Pengguna"}
          </button>
        </form>
      </div>
    </div>
  );
}

export default UserForm;
