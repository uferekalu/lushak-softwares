import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Toaster } from "react-hot-toast";
import { themeInitScript } from "@/lib/theme-script";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });

export const metadata: Metadata = {
  metadataBase: new URL("https://lushaksoftwaresystems.com"),
  title: {
    default: "LUSHAK DATA SYSTEMS - Professional Web & App Development",
    template: "%s | LUSHAK DATA SYSTEMS",
  },
  description:
    "Expert software solutions for websites and cross-platform applications. Registered business delivering elegant, powerful digital products.",
  openGraph: {
    type: "website",
    siteName: "LUSHAK DATA SYSTEMS",
    title: "LUSHAK DATA SYSTEMS - Professional Web & App Development",
    description:
      "Expert software solutions for websites and cross-platform applications. Registered business delivering elegant, powerful digital products.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        {/* Sets the `dark` class before hydration so there's no light-mode flash. */}
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body className={`${inter.variable} font-sans`}>
        <Navbar />
        {children}
        <Footer />
        <Toaster
          position="top-right"
          toastOptions={{
            duration: 5000,
            style: {
              borderRadius: "10px",
              background: "var(--color-ink-800)",
              color: "var(--color-ink-50)",
              maxWidth: "400px",
            },
            success: {
              style: { background: "var(--color-success)", color: "var(--color-success-foreground)" },
            },
            error: {
              style: { background: "var(--color-error)", color: "var(--color-error-foreground)" },
            },
          }}
        />
      </body>
    </html>
  );
}