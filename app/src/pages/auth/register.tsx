import { useState } from "react";
import Head from "next/head";
import Link from "next/link";
import { Header } from "@/components/layout/Header";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { Card } from "@/components/ui/Card";

export default function RegisterPage() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    edd: "",
  });
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState<string | null>(null);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setMessage(null);
    const res = await fetch("/api/auth/register", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form),
    });
    const data = await res.json();
    setLoading(false);
    setMessage(
      res.ok
        ? "Registrasi berhasil! Silakan login."
        : data.error || "Gagal mendaftar"
    );
  };

  return (
    <>
      <Head>
        <title>Daftar — Zaya</title>
      </Head>
      <Header />

      <main className="min-h-[calc(100vh-4rem)] bg-gradient-to-br from-gray-50 to-gray-100 flex items-center justify-center py-12 px-4">
        <div className="w-full max-w-md">
          <div className="text-center mb-8">
            <div className="inline-flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-primary to-primary/80 shadow-lg mb-4">
              <span className="text-white font-bold text-2xl">Z</span>
            </div>
            <h1 className="text-3xl font-bold text-gray-900 mb-2">
              Mulai Perjalanan Anda
            </h1>
            <p className="text-gray-600">
              Daftar untuk mendapatkan rekomendasi nutrisi personal
            </p>
          </div>

          <Card variant="elevated" className="p-8">
            <form onSubmit={submit} className="space-y-5">
              <Input
                label="Nama Lengkap"
                type="text"
                placeholder="Masukkan nama lengkap Anda"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                required
              />

              <Input
                label="Email"
                type="email"
                placeholder="nama@email.com"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                helperText="Kami tidak akan membagikan email Anda"
                required
              />

              <Input
                label="Password"
                type="password"
                placeholder="Minimal 8 karakter"
                value={form.password}
                onChange={(e) => setForm({ ...form, password: e.target.value })}
                helperText="Gunakan kombinasi huruf, angka, dan simbol"
                required
              />

              <Input
                label="Tanggal Perkiraan Lahir (EDD)"
                type="date"
                value={form.edd}
                onChange={(e) => setForm({ ...form, edd: e.target.value })}
                helperText="Opsional - dapat diisi nanti di profil"
              />

              <div className="pt-2">
                <Button
                  type="submit"
                  disabled={loading}
                  className="w-full"
                  size="lg"
                >
                  {loading ? (
                    <>
                      <svg
                        className="animate-spin -ml-1 mr-3 h-5 w-5 text-white"
                        fill="none"
                        viewBox="0 0 24 24"
                      >
                        <circle
                          className="opacity-25"
                          cx="12"
                          cy="12"
                          r="10"
                          stroke="currentColor"
                          strokeWidth="4"
                        />
                        <path
                          className="opacity-75"
                          fill="currentColor"
                          d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                        />
                      </svg>
                      Memproses...
                    </>
                  ) : (
                    "Daftar Sekarang"
                  )}
                </Button>
              </div>

              {message && (
                <div
                  className={`p-4 rounded-lg flex items-center gap-3 ${
                    message.includes("berhasil")
                      ? "bg-green-50 text-green-800 border border-green-200"
                      : "bg-red-50 text-red-800 border border-red-200"
                  }`}
                >
                  {message.includes("berhasil") ? (
                    <svg
                      className="w-5 h-5"
                      fill="currentColor"
                      viewBox="0 0 20 20"
                    >
                      <path
                        fillRule="evenodd"
                        d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                        clipRule="evenodd"
                      />
                    </svg>
                  ) : (
                    <svg
                      className="w-5 h-5"
                      fill="currentColor"
                      viewBox="0 0 20 20"
                    >
                      <path
                        fillRule="evenodd"
                        d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z"
                        clipRule="evenodd"
                      />
                    </svg>
                  )}
                  <p className="text-sm font-medium">{message}</p>
                </div>
              )}

              <p className="text-xs text-gray-500 text-center leading-relaxed">
                Dengan mendaftar, Anda menyetujui{" "}
                <a href="#" className="text-primary hover:underline">
                  Syarat & Ketentuan
                </a>{" "}
                dan{" "}
                <a href="#" className="text-primary hover:underline">
                  Kebijakan Privasi
                </a>{" "}
                kami.
              </p>
            </form>
          </Card>

          <p className="text-center mt-6 text-sm text-gray-600">
            Sudah punya akun?{" "}
            <Link
              href="/auth/login"
              className="text-primary font-semibold hover:text-primary/80"
            >
              Masuk di sini
            </Link>
          </p>
        </div>
      </main>
    </>
  );
}
