import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { useState } from "react";

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="w-full bg-white border-b border-gray-200 sticky top-0 z-50 shadow-sm">
      <div className="container">
        <div className="h-20 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-3 group">
            <div className="h-12 w-12 rounded-xl bg-gradient-to-br from-primary to-blue-700 shadow-md group-hover:shadow-lg transition-all flex items-center justify-center flex-shrink-0">
              <span className="text-white font-bold text-2xl">Z</span>
            </div>
            <span className="font-bold text-xl text-gray-900">Zaya</span>
          </Link>

          <nav className="hidden md:flex items-center gap-8 text-base font-medium text-gray-600">
            <Link
              href="#features"
              className="hover:text-primary transition-colors py-2 px-1"
            >
              Fitur
            </Link>
            <Link
              href="#benefits"
              className="hover:text-primary transition-colors py-2 px-1"
            >
              Manfaat
            </Link>
            <Link
              href="#stories"
              className="hover:text-primary transition-colors py-2 px-1"
            >
              Cerita
            </Link>
            <Link
              href="#faq"
              className="hover:text-primary transition-colors py-2 px-1"
            >
              FAQ
            </Link>
          </nav>

          <div className="hidden md:flex items-center gap-3 flex-shrink-0">
            <Link href="/auth/login">
              <Button variant="ghost" size="md">
                Masuk
              </Button>
            </Link>
            <Link href="/auth/register">
              <Button size="md">Daftar Gratis</Button>
            </Link>
          </div>

          {/* Mobile menu button */}
          <button
            className="md:hidden p-2 rounded-lg hover:bg-gray-100 flex-shrink-0"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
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
                d="M4 6h16M4 12h16M4 18h16"
              />
            </svg>
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {mobileMenuOpen && (
        <div className="md:hidden border-t border-gray-200 bg-white">
          <div className="container py-4 space-y-3">
            <Link
              href="#features"
              className="block py-2 text-gray-600 hover:text-primary"
            >
              Fitur
            </Link>
            <Link
              href="#benefits"
              className="block py-2 text-gray-600 hover:text-primary"
            >
              Manfaat
            </Link>
            <Link
              href="#stories"
              className="block py-2 text-gray-600 hover:text-primary"
            >
              Cerita
            </Link>
            <Link
              href="#faq"
              className="block py-2 text-gray-600 hover:text-primary"
            >
              FAQ
            </Link>
            <div className="pt-3 border-t border-gray-200 flex flex-col gap-2">
              <Link href="/auth/login" className="w-full">
                <Button variant="ghost" className="w-full">
                  Masuk
                </Button>
              </Link>
              <Link href="/auth/register" className="w-full">
                <Button className="w-full">Daftar Gratis</Button>
              </Link>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
