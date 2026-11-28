import type { PropsWithChildren } from "react";

import Page from "./Page";

export default function ContentPage(props: PropsWithChildren<unknown>) {
  return (
    <Page>
      <article className="content-page">{props.children}</article>
    </Page>
  );
}
