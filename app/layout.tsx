import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/Navbar";
import { Toaster } from 'react-hot-toast';
import AuthProvider from "@/libs/context";

export const metadata: Metadata = {
  title: {
    default: "Savage Feed",
    template: '%s | Savage Feed'
  },
  description: "Creating a sample social media site with a firestore DB, CRUD functions, and Auth",
  icons: {
    icon: '/favicon.ico'
  }
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <AuthProvider>
          <Navbar />
          {children}
          <Toaster />
        </AuthProvider>
      </body>
    </html>
  );
}
