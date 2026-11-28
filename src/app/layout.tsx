import type { Metadata } from "next";
import "react-medium-image-zoom/dist/styles.css";
import "./globals.css";

import AppBarMemo from "./components/TeamAppBar";
import ScrollToTop from "./components/ScrollToTop";
import FooterMemo from "./components/Footer";

export const metadata: Metadata = {
  title: "FRC Team 401",
  description: "Copperhead Robotics: FRC Team 401",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <AppBarMemo />
        <ScrollToTop />
        {children}
        <FooterMemo />
      </body>
    </html>
  );
}
