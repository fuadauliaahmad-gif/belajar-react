import { z } from "zod";

export const userSchema = z.object({
  nama: z
    .string()
    .trim()
    .min(3, "nama minimal harus 3 karakter"),

  email: z
    .email("format email tidak valid loh ya"),

  umur: z
    .coerce
    .number()
    .int("umur harus bilangan bulat")
    .min(17, "umur minimal 17 tahun ya")
    .max(100, "umur maksimal 100 tahun"),

  alamat: z.string().trim().min(5, "Alamat minimal 5 karakter"),

  nomorTelepon: z
    .string()
    .trim()
    .min(10, "Nomor telepon minimal 10 digit")
    .max(15, "Nomor telepon maksimal 15 digit"),
});
