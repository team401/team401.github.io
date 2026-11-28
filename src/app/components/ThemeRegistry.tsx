"use client";

import createCache from "@emotion/cache";
import { CacheProvider } from "@emotion/react";
import { useState, type PropsWithChildren } from "react";

export default function ThemeRegistry({ children }: PropsWithChildren) {
  const [cache] = useState(() =>
    createCache({
      key: "team",
      prepend: true,
    }),
  );

  return <CacheProvider value={cache}>{children}</CacheProvider>;
}
