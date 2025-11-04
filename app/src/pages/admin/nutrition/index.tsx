import Head from "next/head";

export default function AdminNutritionPage() {
  return (
    <>
      <Head>
        <title>Nutrition Plans — Admin</title>
      </Head>
      <main className="container py-10">
        <h1 className="text-2xl font-semibold mb-6">Nutrition Plans</h1>
        <p className="text-gray-600">
          Tinjau rencana makan yang dihasilkan pengguna (akan diintegrasikan).
        </p>
      </main>
    </>
  );
}
