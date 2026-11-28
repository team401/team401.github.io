import type { Metadata } from "next";
import * as React from "react";
import { Suspense } from "react";
import "react-medium-image-zoom/dist/styles.css";
import "./ui.css";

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
        <div className="toolbar-spacer" aria-hidden="true" />
        <Suspense fallback={<div style={{ height: "100vh" }}></div>}>
          {children}
        </Suspense>
        <FooterMemo />
      </body>
    </html>
  );
}
