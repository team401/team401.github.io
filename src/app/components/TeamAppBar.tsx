"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

import RespImage from "./RespImage";

export type PageType = {
  path: string;
  title: string;
};

export default function TeamAppBar() {
  const pathname = usePathname();

  const pages: PageType[] = [
    { path: "/", title: "About Us" },
    { path: "/first/", title: "About FIRST" },
    { path: "/involved/", title: "Join Us" },
    { path: "/coalition/", title: "Coalition" },
    { path: "/robots/", title: "Robots" },
    { path: "/projects/", title: "Projects" },
    { path: "/resources/", title: "Resources" },
    { path: "/sponsors/", title: "Sponsors" },
    { path: "/calendar/", title: "Calendar" },
  ];

  const [open, setOpen] = React.useState(false);
  const menuRef = React.useRef<HTMLDivElement>(null);

  React.useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setOpen(false);
      }
    };

    if (open) {
      document.addEventListener("mousedown", handleClickOutside);
      return () => document.removeEventListener("mousedown", handleClickOutside);
    }
  }, [open]);

  React.useEffect(() => {
    if (open) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const toggleDrawer = (state: boolean) => (event: React.KeyboardEvent | React.MouseEvent) => {
    if (
      event &&
      event.type === "keydown" &&
      ((event as React.KeyboardEvent).key === "Tab" ||
        (event as React.KeyboardEvent).key === "Shift")
    ) {
      return;
    }

    setOpen(state);
  };

  const logoImage = (
    <RespImage
      src="/img/logo_white.png"
      height="30px"
      width="70px"
      sizes="70px"
      priority={true}
    />
  );

  return (
    <>
      <header
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          right: 0,
          height: 64,
          backgroundColor: "var(--color-secondary)",
          zIndex: 1000,
          display: "flex",
          alignItems: "center",
        }}
      >
        <nav className="container" style={{ display: "flex", alignItems: "center", height: "100%", padding: 0 }}>
          <Link
            href="/"
            style={{
              display: "inline-flex",
              alignItems: "center",
              textDecoration: "none",
              flexShrink: 0,
            }}
          >
            <div
              style={{
                display: "none",
                paddingLeft: 8,
                flexShrink: 0,
              }}
            >
              {logoImage}
            </div>
          </Link>

          <button
            className="md:display-none"
            style={{
              display: "flex",
              marginRight: 8,
            }}
            aria-label="open menu"
            aria-controls="menu-appbar"
            aria-haspopup="true"
            onClick={toggleDrawer(true)}
          >
            <svg viewBox="0 0 24 24" width="24" height="24" fill="white">
              <path d="M3 18h18v-2H3v2zm0-5h18v-2H3v2zm0-7v2h18V6H3z"/>
            </svg>
          </button>

          <div
            style={{
              display: "none",
              flexGrow: 1,
            }}
          >
            {pages.map((page) => (
              <div key={page.path}>
                {page.path !== "/" && (
                  <Link
                    href={page.path}
                    style={{
                      textDecoration: page.path === pathname ? "underline" : "none",
                      color: "white",
                      fontWeight: page.path === pathname ? 800 : 400,
                      padding: "8px 12px",
                      display: "block",
                      textAlign: "center",
                      fontSize: "0.875rem",
                    }}
                    onClick={() => setOpen(false)}
                  >
                    {page.title}
                  </Link>
                )}
              </div>
            ))}
          </div>

          <Link
            href="/"
            style={{
              display: "inline-flex",
              alignItems: "center",
              textDecoration: "none",
              flexShrink: 0,
            }}
          >
            <div
              style={{
                display: "none",
                flexShrink: 0,
              }}
            >
              {logoImage}
            </div>
          </Link>
        </nav>
      </header>

      <div
        ref={menuRef}
        style={{
          position: "fixed",
          top: 64,
          left: 0,
          bottom: 0,
          backgroundColor: "white",
          zIndex: 999,
          display: open ? "block" : "none",
          width: 280,
        }}
      >
        <nav onClick={toggleDrawer(false)}>
          <div style={{ padding: 16 }}>
            {pages.map((page) => (
              <div key={page.title}>
                <Link
                  href={page.path}
                  style={{
                    textDecoration: page.path === pathname ? "underline" : "none",
                    color: "var(--color-text-secondary)",
                    fontSize: 18,
                    fontWeight: page.path === pathname ? 800 : 400,
                    display: "block",
                    padding: "8px 0",
                  }}
                >
                  {page.title}
                </Link>
                <hr style={{ border: "none", borderTop: "1px solid #ddd", margin: 0 }} />
              </div>
            ))}
          </div>
        </nav>
      </div>
    </>
  );
}

export const AppBarMemo = React.memo(TeamAppBar);
