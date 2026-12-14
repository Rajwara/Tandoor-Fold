import type { Metadata, Viewport } from "next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Loader from "@/components/Loader";
import SiteEffects from "@/components/SiteEffects";
import "./globals.css";

export const metadata: Metadata = {
  title: { template: "%s | WRAPSTREET", default: "WRAPSTREET" },
  description: "Restaurant website template.",
  icons: { icon: { url: "/assets/img/favicon.svg", type: "image/svg+xml" } },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <Loader />
        <div className="wipe" aria-hidden="true" />
        <div className="progress" aria-hidden="true" />
        <div className="overlay" />
        <Header />
        <main>{children}</main>
        <Footer />
        <SiteEffects />
      </body>
    </html>
  );
}
