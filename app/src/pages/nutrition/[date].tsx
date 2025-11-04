import Head from "next/head";
import { useRouter } from "next/router";
import { Header } from "@/components/layout/Header";

export default function NutritionByDatePage() {
  const { query } = useRouter();
  const date = query.date as string;

  return (
    <>
      <Head>
        <title>Nutrition Plan — {date}</title>
      </Head>
      <Header />
      <main className="container py-10">
        <h1 className="text-2xl font-semibold">Plan untuk {date}</h1>
        <p className="text-gray-600">
          Tampilan detail plan akan diisi kemudian.
        </p>
      </main>
    </>
  );
}
