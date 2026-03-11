import { Geist } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import { CheckoutProvider } from "@/context/CheckoutContext";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

export const metadata = {
  title: "Ecoyaan - Checkout",
  description: "Sustainable shopping checkout flow for Ecoyaan",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={`${geistSans.variable} antialiased`}>
        <CheckoutProvider>
          <Header />
          <main className="max-w-5xl mx-auto px-4 py-8">{children}</main>
        </CheckoutProvider>
      </body>
    </html>
  );
}
