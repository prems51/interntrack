import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { ApplicationProvider } from "@/context/application-context";
import { Toaster } from "sonner";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
});

export const metadata: Metadata = {
  title: "InternTrack — Track every application.",
  description:
    "Manage and track your internship applications in one clean, minimal, and professional dashboard.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-slate-50/20 font-sans">
        <ApplicationProvider>
          {children}
          <Toaster position="top-right" richColors closeButton />
        </ApplicationProvider>
      </body>
    </html>
  );
}

