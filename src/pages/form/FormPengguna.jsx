import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { userSchema } from "../../schemas/userSchemas";

function FieldError({ error }) {
  if (!error) return null;
  return (
    <p style={{ color: "#ef4444", fontSize: "13px", margin: "4px 0 0" }}>
      {error.message}
    </p>
  );
}

function FormPengguna() {
  const [isSuccess, setIsSuccess] = useState(false);
  const [submitError, setSubmitError] = useState("");

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: zodResolver(userSchema),
    defaultValues:  {
      nama: "",
      email: "",
      umur: "",
      alamat: "",
      nomorTelepon: "",
    },
  });

  // Simulasi proses penyimpanan data
  async function onSubmit(data) {
    setIsSuccess(false);
    setSubmitError("");

    try {
      console.log("Data pengguna:", data);

      await new Promise((resolve) => setTimeout(resolve, 1500));

      setIsSuccess(true);
    } catch (error) {
      console.error("Error saat menyimpan data pengguna:", error);
      setSubmitError("Gagal menyimpan data pengguna.");
    }
  }

  // Mengatur ulang seluruh input
  function handleReset() {
    reset();
    setIsSuccess(false);
    setSubmitError("");
  }

  return (
    <div className="halaman-wrapper">
      <section className="halaman-header">
        <span className="badge-kategori">React Hook Form + Zod</span>
        <h1 className="halaman-judul">Form Data Pengguna</h1>
        <p className="subjudul-halaman">
          Contoh form validasi menggunakan React Hook Form dan Zod schema.
        </p>
      </section>

      <div className="kartu-modern" style={{ maxWidth: "520px", margin: "0 auto", padding: "30px" }}>
        {isSuccess && (
          <div className="alert-sukses" role="status" style={{ marginBottom: "20px" }}>
            ✅ <strong>Data pengguna berhasil disimpan!</strong>
          </div>
        )}

        {submitError && (
          <div className="alert-error" role="alert" style={{ marginBottom: "20px" }}>
            ⚠️ {submitError}
          </div>
        )}

        <form
          onSubmit={handleSubmit(onSubmit)}
          onChange={() => {
            setIsSuccess(false);
            setSubmitError("");
          }}
          className="form-kontak"
          noValidate
        >
          <div className="form-group">
            <label htmlFor="nama">Nama</label>
            <input
              id="nama"
              type="text"
              placeholder="Masukkan nama"
              {...register("nama")}
            />
            <FieldError error={errors.nama} />
          </div>

          <div className="form-group">
            <label htmlFor="email">Email</label>
            <input
              id="email"
              type="email"
              placeholder="Masukkan email"
              {...register("email")}
            />
            <FieldError error={errors.email} />
          </div>

          <div className="form-group">
            <label htmlFor="umur">Umur</label>
            <input
              id="umur"
              type="number"
              placeholder="Masukkan umur"
              {...register("umur")}
            />
            <FieldError error={errors.umur} />
          </div>

          <div className="form-group">
            <label htmlFor="alamat">Alamat</label>
            <textarea
              id="alamat"
              rows="3"
              placeholder="Masukkan alamat"
              {...register("alamat")}
            />
            <FieldError error={errors.alamat} />
          </div>

          <div className="form-group">
            <label htmlFor="nomorTelepon">Nomor Telepon</label>
            <input
              id="nomorTelepon"
              type="tel"
              placeholder="Contoh: 081234567890"
              {...register("nomorTelepon")}
            />
            <FieldError error={errors.nomorTelepon} />
          </div>

          <div style={{ display: "flex", gap: "12px", marginTop: "8px" }}>
            <button type="submit" className="tombol-utama" style={{ flex: 1 }} disabled={isSubmitting}>
              {isSubmitting ? "Menyimpan..." : "Simpan Data"}
            </button>

            <button
              type="button"
              className="tombol-sekunder"
              onClick={handleReset}
              disabled={isSubmitting}
            >
              Reset
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default FormPengguna;
