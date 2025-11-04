import Head from "next/head";
import { Header } from "@/components/layout/Header";
import { useState } from "react";
import { Button } from "@/components/ui/Button";

export default function GeneratePage() {
  const [pregnancyId, setPregnancyId] = useState("");
  const [date, setDate] = useState<string>(
    new Date().toISOString().slice(0, 10)
  );
  const [result, setResult] = useState<any>(null);
  const [loading, setLoading] = useState(false);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    const res = await fetch("/api/nutrition/generate", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ pregnancy_id: pregnancyId, date }),
    });
    const data = await res.json();
    setLoading(false);
    setResult(data);
  };

  return (
    <>
      <Head>
        <title>Generate Plan — Zaya</title>
      </Head>
      <Header />
      <main className="container py-10">
        <h1 className="text-2xl font-semibold mb-6">Generate Nutrition Plan</h1>
        <form onSubmit={submit} className="space-y-4 max-w-md">
          <input
            className="w-full border rounded px-3 h-10"
            placeholder="Pregnancy ID"
            value={pregnancyId}
            onChange={(e) => setPregnancyId(e.target.value)}
          />
          <input
            type="date"
            className="w-full border rounded px-3 h-10"
            value={date}
            onChange={(e) => setDate(e.target.value)}
          />
          <Button disabled={loading || !pregnancyId}>
            {loading ? "Generating..." : "Generate"}
          </Button>
        </form>

        {result?.data && (
          <div className="mt-8 bg-surface border rounded p-4">
            <div className="font-semibold">
              Total Calories: {result.data.total_calories}
            </div>
            <ul className="mt-3 space-y-2">
              {result.data.meals_json?.map((m: any, i: number) => (
                <li key={i} className="border rounded p-3">
                  <div className="font-medium">{m.name}</div>
                  <div className="text-sm text-gray-600">{m.calories} kcal</div>
                </li>
              ))}
            </ul>
          </div>
        )}
      </main>
    </>
  );
}
