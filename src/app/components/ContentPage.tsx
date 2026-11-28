import { PropsWithChildren } from "react";

import Page from "./Page";

export default function ContentPage(props: PropsWithChildren<unknown>) {
  return (
    <Page>
      <article className="content-article">
        {props.children}
      </article>
    </Page>
  );
}
