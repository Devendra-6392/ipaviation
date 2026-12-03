import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import PageTransitionLoader from "@/components/PageTransitionLoader";
import EnquiryModal from "@/components/EnquiryModal";
import "./globals.css";

export const metadata: Metadata = {
  title: "IP Aviation Solutions — Flagship Pilot Academy",
  description:
    "Professional flight training in the Philippines with uncompromising Swiss instructional precision, Garmin glass-cockpit fleets, and dual sea-to-runway flight environments.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin=""
        />
        <link
          href="https://fonts.googleapis.com/css2?family=EB+Garamond:ital,wght@0,400..800;1,400..800&family=Manrope:wght@300;400;500;600;700&display=swap"
          rel="stylesheet"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:opsz,wght,FILL,GRAD@20..48,100..700,0..1,-50..200"
          rel="stylesheet"
        />
      </head>
      <body className="bg-surface font-body-md text-on-surface antialiased selection:bg-secondary-container selection:text-on-secondary-container min-h-screen flex flex-col justify-between">
        <PageTransitionLoader />
        <Navbar />
        <main className="w-full pt-[56px] sm:pt-[64px] bg-surface flex-grow">
          {children}
        </main>
        <Footer />
        <EnquiryModal />
      </body>
    </html>
  );
}
