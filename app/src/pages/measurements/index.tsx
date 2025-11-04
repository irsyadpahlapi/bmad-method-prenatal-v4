import Head from "next/head";
import { Header } from "@/components/layout/Header";

export default function MeasurementsPage() {
  return (
    <>
      <Head>
        <title>Measurements — Zaya</title>
      </Head>
      <Header />
      <main className="container py-10">
        <h1 className="text-2xl font-semibold">Measurements</h1>
        <p className="text-gray-600">
          Riwayat measurement akan ditampilkan di sini.
        </p>
      </main>
    </>
  );
}
