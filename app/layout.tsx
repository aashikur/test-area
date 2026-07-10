import type { Metadata } from "next";
import "./globals.css";
import StoreProvider from "./StoreProvider";

export const metadata: Metadata = {
  title: "RLS Hackathon Frontend",
  description: "Built with Next.js & RTK Query",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased bg-gray-50 text-gray-900">
        <StoreProvider>{children}</StoreProvider>
      </body>
    </html>
  );
}
