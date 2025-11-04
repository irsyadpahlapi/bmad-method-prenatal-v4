import Head from "next/head";
import Link from "next/link";
import { Header } from "@/components/layout/Header";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";

export default function Dashboard() {
  return (
    <>
      <Head>
        <title>Dashboard — Zaya</title>
      </Head>
      <Header />

      <main className="bg-gray-50 min-h-screen">
        <div className="container py-8">
          {/* Welcome Section */}
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-gray-900 mb-2">
              Selamat Datang, Ibu! 👋
            </h1>
            <p className="text-gray-600">
              Berikut ringkasan kehamilan Anda hari ini
            </p>
          </div>

          {/* Stats Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            <Card
              variant="elevated"
              className="bg-gradient-to-br from-primary to-primary/90 text-white"
            >
              <div className="flex items-start justify-between mb-4">
                <div>
                  <p className="text-white/80 text-sm font-medium mb-1">
                    Trimester Saat Ini
                  </p>
                  <p className="text-3xl font-bold">Ke-2</p>
                </div>
                <div className="w-12 h-12 rounded-xl bg-white/20 backdrop-blur-sm flex items-center justify-center">
                  <svg
                    className="w-6 h-6"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
                    />
                  </svg>
                </div>
              </div>
              <p className="text-sm text-white/80">
                Minggu ke-24 dari 40 minggu
              </p>
            </Card>

            <Card variant="elevated">
              <div className="flex items-start justify-between mb-4">
                <div>
                  <p className="text-gray-600 text-sm font-medium mb-1">
                    Berat Badan
                  </p>
                  <p className="text-3xl font-bold text-gray-900">64 kg</p>
                </div>
                <div className="w-12 h-12 rounded-xl bg-green-100 flex items-center justify-center">
                  <svg
                    className="w-6 h-6 text-green-600"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6"
                    />
                  </svg>
                </div>
              </div>
              <p className="text-sm text-gray-600">+2 kg dari bulan lalu</p>
            </Card>

            <Card variant="elevated">
              <div className="flex items-start justify-between mb-4">
                <div>
                  <p className="text-gray-600 text-sm font-medium mb-1">
                    Checklist Hari Ini
                  </p>
                  <p className="text-3xl font-bold text-gray-900">3/5</p>
                </div>
                <div className="w-12 h-12 rounded-xl bg-blue-100 flex items-center justify-center">
                  <svg
                    className="w-6 h-6 text-blue-600"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2"
                    />
                  </svg>
                </div>
              </div>
              <p className="text-sm text-gray-600">2 item tersisa</p>
            </Card>
          </div>

          {/* Main Content Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Left Column - Quick Actions */}
            <div className="lg:col-span-2 space-y-6">
              <Card variant="bordered">
                <div className="flex items-center justify-between mb-6">
                  <h2 className="text-xl font-bold text-gray-900">
                    Aktivitas Hari Ini
                  </h2>
                  <Link href="/measurements">
                    <Button variant="ghost" size="sm">
                      Lihat Semua
                    </Button>
                  </Link>
                </div>

                <div className="space-y-3">
                  {[
                    {
                      icon: "✅",
                      text: "Minum vitamin pagi",
                      time: "08:00",
                      done: true,
                    },
                    {
                      icon: "🍽️",
                      text: "Sarapan bergizi",
                      time: "08:30",
                      done: true,
                    },
                    {
                      icon: "💊",
                      text: "Suplemen zat besi",
                      time: "14:00",
                      done: true,
                    },
                    {
                      icon: "🚶‍♀️",
                      text: "Jalan santai 20 menit",
                      time: "16:00",
                      done: false,
                    },
                    {
                      icon: "🌙",
                      text: "Minum vitamin malam",
                      time: "20:00",
                      done: false,
                    },
                  ].map((item, i) => (
                    <div
                      key={i}
                      className={`flex items-center gap-4 p-4 rounded-lg transition-colors ${
                        item.done
                          ? "bg-gray-50"
                          : "bg-blue-50 border border-blue-200"
                      }`}
                    >
                      <div className="text-2xl">{item.icon}</div>
                      <div className="flex-1">
                        <p
                          className={`font-medium ${
                            item.done
                              ? "text-gray-500 line-through"
                              : "text-gray-900"
                          }`}
                        >
                          {item.text}
                        </p>
                        <p className="text-xs text-gray-500">{item.time}</p>
                      </div>
                      {!item.done && (
                        <Button size="sm" variant="outline">
                          Tandai Selesai
                        </Button>
                      )}
                    </div>
                  ))}
                </div>
              </Card>

              <Card variant="bordered">
                <h2 className="text-xl font-bold text-gray-900 mb-4">
                  Akses Cepat
                </h2>
                <div className="grid grid-cols-2 gap-4">
                  <Link href="/generate">
                    <div className="p-4 rounded-lg border-2 border-gray-200 hover:border-primary hover:bg-primary/5 transition-all cursor-pointer group">
                      <div className="w-10 h-10 rounded-lg bg-primary/10 group-hover:bg-primary/20 flex items-center justify-center mb-3">
                        <svg
                          className="w-6 h-6 text-primary"
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M12 6v6m0 0v6m0-6h6m-6 0H6"
                          />
                        </svg>
                      </div>
                      <p className="font-semibold text-gray-900">
                        Buat Rencana Nutrisi
                      </p>
                      <p className="text-xs text-gray-600 mt-1">
                        Generate meal plan harian
                      </p>
                    </div>
                  </Link>

                  <Link href="/measurements">
                    <div className="p-4 rounded-lg border-2 border-gray-200 hover:border-primary hover:bg-primary/5 transition-all cursor-pointer group">
                      <div className="w-10 h-10 rounded-lg bg-green-100 group-hover:bg-green-200 flex items-center justify-center mb-3">
                        <svg
                          className="w-6 h-6 text-green-600"
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"
                          />
                        </svg>
                      </div>
                      <p className="font-semibold text-gray-900">
                        Catat Pengukuran
                      </p>
                      <p className="text-xs text-gray-600 mt-1">
                        Berat badan & tekanan darah
                      </p>
                    </div>
                  </Link>
                </div>
              </Card>
            </div>

            {/* Right Column - Upcoming & Tips */}
            <div className="space-y-6">
              <Card
                variant="bordered"
                className="bg-gradient-to-br from-accent/5 to-accent/10 border-accent/20"
              >
                <h3 className="text-lg font-bold text-gray-900 mb-4">
                  Pengingat Berikutnya
                </h3>
                <div className="space-y-4">
                  <div className="flex gap-3">
                    <div className="flex-shrink-0 w-12 h-12 rounded-lg bg-accent/20 flex items-center justify-center">
                      <svg
                        className="w-6 h-6 text-accent"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
                        />
                      </svg>
                    </div>
                    <div>
                      <p className="font-semibold text-gray-900">
                        Kontrol Dokter
                      </p>
                      <p className="text-sm text-gray-600">Besok, 10:00 WIB</p>
                      <p className="text-xs text-gray-500 mt-1">
                        Dr. Sarah - RS Bunda
                      </p>
                    </div>
                  </div>
                </div>
              </Card>

              <Card variant="bordered">
                <h3 className="text-lg font-bold text-gray-900 mb-4">
                  Tips Hari Ini 💡
                </h3>
                <div className="space-y-3">
                  <p className="text-sm text-gray-700 leading-relaxed">
                    Di trimester 2, kebutuhan kalori meningkat sekitar 340
                    kalori per hari. Pastikan asupan protein dan kalsium
                    tercukupi!
                  </p>
                  <Link
                    href="#"
                    className="inline-flex items-center text-sm font-medium text-primary hover:text-primary/80"
                  >
                    Baca selengkapnya
                    <svg
                      className="w-4 h-4 ml-1"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M9 5l7 7-7 7"
                      />
                    </svg>
                  </Link>
                </div>
              </Card>

              <Card
                variant="bordered"
                className="bg-gradient-to-br from-purple-50 to-pink-50 border-purple-200"
              >
                <h3 className="text-lg font-bold text-gray-900 mb-3">
                  Perkembangan Bayi
                </h3>
                <p className="text-sm text-gray-700 leading-relaxed mb-3">
                  Minggu ini bayi Anda seukuran jagung manis! Panjang sekitar 30
                  cm dan berat 600 gram.
                </p>
                <div className="text-4xl text-center py-4">🌽</div>
              </Card>
            </div>
          </div>
        </div>
      </main>
    </>
  );
}
