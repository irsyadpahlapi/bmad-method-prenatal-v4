import Head from "next/head";
import { useQuery } from "@tanstack/react-query";

export default function AdminFoodItemsPage() {
  const { data } = useQuery({
    queryKey: ["food-items"],
    queryFn: async () => {
      const res = await fetch("/api/food-items");
      return res.json();
    },
  });
  const items = data?.data || [];
  return (
    <>
      <Head>
        <title>Food Items — Admin</title>
      </Head>
      <main className="container py-10">
        <h1 className="text-2xl font-semibold mb-6">Food Items</h1>
        <div className="bg-surface border rounded-lg overflow-hidden">
          <table className="w-full text-sm">
            <thead className="bg-gray-50">
              <tr>
                <th className="text-left p-3">Name</th>
                <th className="text-left p-3">Calories</th>
                <th className="text-left p-3">Protein</th>
                <th className="text-left p-3">Fat</th>
                <th className="text-left p-3">Carbs</th>
              </tr>
            </thead>
            <tbody>
              {items.map((it: any) => (
                <tr key={it.id} className="border-t">
                  <td className="p-3">{it.name}</td>
                  <td className="p-3">{it.calories}</td>
                  <td className="p-3">{it.protein}</td>
                  <td className="p-3">{it.fat}</td>
                  <td className="p-3">{it.carbs}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </main>
    </>
  );
}
