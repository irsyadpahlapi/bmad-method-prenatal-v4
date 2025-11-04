import Head from "next/head";

export default function AdminPatientsPage() {
  return (
    <>
      <Head>
        <title>Patients — Admin</title>
      </Head>
      <main className="container py-10">
        <h1 className="text-2xl font-semibold mb-6">Patients</h1>
        <p className="text-gray-600">
          Daftar pasien akan ditampilkan di sini (integrasi selanjutnya).
        </p>
      </main>
    </>
  );
}
