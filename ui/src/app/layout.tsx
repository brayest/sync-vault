import type { Metadata } from "next";
import { Sidebar } from "@/components/layout/sidebar";
import "./globals.css";

export const metadata: Metadata = {
  title: "SYNCVAULT",
  description: "Identity. Synchronized. Secured.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body className="min-h-screen bg-background text-slate-100 antialiased">
        <Sidebar />
        <main className="pl-64">
          {children}
        </main>
      </body>
    </html>
  );
}
