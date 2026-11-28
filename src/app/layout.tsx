import type { Metadata } from "next";
import * as React from "react";
import { Suspense } from "react";
import { CssBaseline, GlobalStyles, ThemeProvider, Toolbar } from "@mui/material";
import "react-medium-image-zoom/dist/styles.css";

import AppBarMemo from "./components/TeamAppBar";
import ScrollToTop from "./components/ScrollToTop";
import FooterMemo from "./components/Footer";
import theme from "./theme";
import ThemeRegistry from "./components/ThemeRegistry";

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
        <ThemeRegistry>
          <ThemeProvider theme={theme}>
            <CssBaseline />
            <GlobalStyles
              styles={{
                html: {
                  minHeight: "100%",
                  backgroundColor: "#eeeeee !important",
                },
                body: {
                  minHeight: "100%",
                  backgroundColor: "#eeeeee !important",
                },
                "button::-moz-focus-inner": {
                  border: 0,
                  padding: 0,
                },
              }}
            />
            <AppBarMemo />
            <ScrollToTop />
            <Toolbar />
            <Suspense fallback={<div style={{ height: "100vh" }}></div>}>
              {children}
            </Suspense>
            <FooterMemo />
          </ThemeProvider>
        </ThemeRegistry>
      </body>
    </html>
  );
}
