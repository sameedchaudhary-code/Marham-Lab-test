import type { Metadata } from "next";
import "./globals.css";
import Header from "./components/Header";
import Footer from "./components/Footer";
import WhatsAppButton from "./components/WhatsAppButton";

export const metadata: Metadata = {
  title: {
    default: "Lab Tests & Health Packages | Marham",
    template: "%s | Marham",
  },
  description:
    "Book lab tests online in Pakistan. Compare prices from Chughtai Lab, Excel Labs, Dr. Essa's Lab & more. Home sample collection available. Marham.pk",
  keywords: [
    "lab tests Pakistan",
    "blood test online",
    "home sample collection",
    "Marham labs",
    "health packages",
    "CBC test",
    "diagnostic tests",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </head>
      <body suppressHydrationWarning style={{ margin: 0, padding: 0, minHeight: '100vh', display: 'flex', flexDirection: 'column', fontFamily: "'DM Sans', sans-serif" }}>
        <Header />
        <main style={{ flex: 1 }}>{children}</main>
        <Footer />
        <WhatsAppButton />
      </body>
    </html>
  );
}
