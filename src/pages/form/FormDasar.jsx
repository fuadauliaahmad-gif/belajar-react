import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { userSchema } from "../../schemas/userSchemas";

/** Menampilkan pesan kesalahan atau pesan validasi sukses per input. */
function FieldFeedback({ error, isValid, validMessage }) {
  if (error) {
    return (
      <p style={{ color: "#ef4444", fontSize: "13px", margin: "4px 0 0" }}>
        {error.message}
      </p>
    );
  }

  if (isValid) {
    return (
      <p style={{ color: "#4ade80", fontSize: "13px", margin: "4px 0 0" }}>
        ✓ {validMessage}
      </p>
    );
  }

  return null;
}

function FormDasar() {
  const [submittedData, setSubmittedData] = useState(null);

  const {
    register,
    handleSubmit,
    formState: { errors, dirtyFields },
  } = useForm({
    resolver: zodResolver(userSchema),
    mode: "onChange",
    defaultValues: {
      nama: "",
      email: "",
      umur: "",
    },
  });

  function onSubmit(data) {
    console.log("Data Pengguna:", data);
    setSubmittedData(data);
  }

  function onInvalid() {
    setSubmittedData(null);
  }

  return (
    <div className="halaman-wrapper">
      <section className="halaman-header">
        <span className="badge-kategori">
          React Hook Form & Zod
        </span>

        <h1 className="halaman-judul">
          Form Data Pengguna
        </h1>

        <p className="subjudul-halaman">
          Form dengan validasi menggunakan Zod.
        </p>
      </section>

      <div
        className="kartu-modern"
        style={{
          maxWidth: "480px",
          margin: "0 auto",
          padding: "28px",
        }}
      >
        {submittedData && (
          <div
            className="alert-sukses"
            role="status"
            style={{ marginBottom: "20px" }}
          >
            ✅ <strong>Berhasil!</strong> Semua inputan sudah benar:
            <div style={{ marginTop: "6px", fontSize: "13px" }}>
              Nama: <strong>{submittedData.nama}</strong> • Email:{" "}
              <strong>{submittedData.email}</strong> • Umur:{" "}
              <strong>{submittedData.umur} tahun</strong>
            </div>
          </div>
        )}

        <form
          onSubmit={handleSubmit(onSubmit, onInvalid)}
          onChange={() => setSubmittedData(null)}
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

            <FieldFeedback
              error={errors.nama}
              isValid={dirtyFields.nama}
              validMessage="Nama sudah benar"
            />
          </div>

          <div className="form-group">
            <label htmlFor="email">Email</label>

            <input
              id="email"
              type="email"
              placeholder="Masukkan email"
              {...register("email")}
            />

            <FieldFeedback
              error={errors.email}
              isValid={dirtyFields.email}
              validMessage="Format email sudah benar"
            />
          </div>

          <div className="form-group">
            <label htmlFor="umur">Umur</label>

            <input
              id="umur"
              type="number"
              placeholder="Masukkan umur"
              {...register("umur")}
            />

            <FieldFeedback
              error={errors.umur}
              isValid={dirtyFields.umur}
              validMessage="Umur sudah benar"
            />
          </div>

          <button
            type="submit"
            className="tombol-utama tombol-kirim"
          >
            Submit
          </button>
        </form>
      </div>
    </div>
  );
}

export default FormDasar;
