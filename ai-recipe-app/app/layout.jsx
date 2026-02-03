import { Inter } from "next/font/google";
import "./globals.css";
import { ClerkProvider } from "@clerk/nextjs";
import { Toaster } from "sonner";
import Header from "@/components/Header";
import { neobrutalism } from "@clerk/themes";
import Image from "next/image";
import Link from "next/link";

const inter = Inter({ subsets: ["latin"] });

export const metadata = {
  title: "CloudCater X - AI Recipes Platform",
  description: "AI-powered cooking assistant that turns leftovers into meals",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={inter.className}>
        <ClerkProvider
          appearance={{
            baseTheme: neobrutalism,
          }}
        >
          <Header />
          <main className="min-h-screen">{children}</main>
          <Toaster richColors />

          {/* ================= FOOTER ================= */}
          <footer className="border-t bg-stone-50">
            <div className="max-w-6xl mx-auto px-6 py-12 grid gap-10 md:grid-cols-4">

              {/* Logo + Description */}
              <div>
                <Link
                  href="/"
                  className="flex items-center gap-3 mb-4 hover:opacity-90 transition"
                >
                  <Image
                    src="/logo.png"
                    alt="CloudCater X Logo"
                    width={96}
                    height={96}
                    className="w-16 h-auto"
                  />
                  <span className="text-xl font-bold">CloudCater X</span>
                </Link>

                <p className="text-sm text-stone-600 max-w-xs">
                  Your AI-powered kitchen assistant. Turn leftovers into
                  delicious recipes in seconds.
                </p>
              </div>

              {/* Product Links */}
              <div>
                <h4 className="font-semibold mb-4">Product</h4>
                <ul className="space-y-2 text-sm text-stone-600">
                  <li><Link href="/dashboard" className="hover:text-orange-600">Dashboard</Link></li>
                  <li><Link href="/pricing" className="hover:text-orange-600">Pricing</Link></li>
                  <li><Link href="/features" className="hover:text-orange-600">Features</Link></li>
                </ul>
              </div>

              {/* Legal Links */}
              <div>
                <h4 className="font-semibold mb-4">Legal</h4>
                <ul className="space-y-2 text-sm text-stone-600">
                  <li><Link href="/privacy" className="hover:text-orange-600">Privacy Policy</Link></li>
                  <li><Link href="/terms" className="hover:text-orange-600">Terms of Service</Link></li>
                </ul>
              </div>

              {/* Contact Info */}
              <div>
                <h4 className="font-semibold mb-4">Contact</h4>
                <ul className="space-y-2 text-sm text-stone-600">
                  <li>📧 support@cloudcaterx.com</li>
                  <li>📞 +91 6386828018</li>
                  <li>📍 India</li>
                </ul>
              </div>
            </div>

            {/* Bottom Bar */}
            <div className="border-t text-center py-4 text-sm text-stone-500">
              Made with 💗 by Nidhi Rajput © {new Date().getFullYear()}
            </div>
          </footer>
        </ClerkProvider>
      </body>
    </html>
  );
}
