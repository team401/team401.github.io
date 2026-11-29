"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

import RespImage from "./RespImage";
import { MenuIcon } from "./icons";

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

  React.useEffect(() => {
    if (!open) {
      return;
    }

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
      }
    };

    const scrollbar = window.innerWidth - document.documentElement.clientWidth;
    const previousOverflow = document.body.style.overflow;
    const previousPadding = document.body.style.paddingRight;

    document.body.style.overflow = "hidden";
    if (scrollbar > 0) {
      document.body.style.paddingRight = `${scrollbar}px`;
    }
    document.addEventListener("keydown", onKeyDown);

    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = previousOverflow;
      document.body.style.paddingRight = previousPadding;
    };
  }, [open]);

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
    <header className="app-bar">
      <div className="app-bar__bar">
        <Link
          href="/"
          className="app-bar__logo app-bar__logo--desktop"
          aria-label="FRC Team 401 home"
        >
          {logoImage}
        </Link>
        <div className="app-bar__menu">
          <button
            type="button"
            className="icon-button"
            aria-label="open menu"
            aria-controls="menu-appbar"
            aria-haspopup="true"
            aria-expanded={open}
            onClick={() => setOpen(true)}
          >
            <MenuIcon />
          </button>
        </div>
        <Link
          href="/"
          className="app-bar__logo app-bar__logo--mobile"
          aria-label="FRC Team 401 home"
        >
          {logoImage}
        </Link>
        <span className="app-bar__spacer" aria-hidden="true" />
        <nav className="app-bar__nav" aria-label="Main">
          {pages.map((page) =>
            page.path === "/" ? null : (
              <div key={page.path}>
                <Link
                  href={page.path}
                  prefetch={page.path === "/calendar/" ? false : undefined}
                  style={{ textDecoration: "none" }}
                  aria-current={page.path === pathname ? "page" : undefined}
                >
                  <button
                    type="button"
                    className={
                      "nav-button" +
                      (page.path === pathname ? " nav-button--active" : "")
                    }
                  >
                    {page.title}
                  </button>
                </Link>
              </div>
            ),
          )}
        </nav>
      </div>
      {open ? (
        <div className="drawer-root">
          <div
            className="drawer-backdrop"
            onClick={() => setOpen(false)}
          />
          <aside
            className="drawer"
            role="dialog"
            aria-modal="true"
            aria-label="Navigation menu"
          >
            <nav className="drawer__nav" onClick={() => setOpen(false)}>
              {pages.map((page) => (
                <React.Fragment key={page.path}>
                  <Link
                    href={page.path}
                    prefetch={page.path === "/calendar/" ? false : undefined}
                    className={
                      "drawer__item" +
                      (page.path === pathname ? " drawer__item--active" : "")
                    }
                  >
                    {page.title}
                  </Link>
                  <hr className="drawer__divider" />
                </React.Fragment>
              ))}
            </nav>
          </aside>
        </div>
      ) : null}
    </header>
  );
}

export const AppBarMemo = React.memo(TeamAppBar);
