import type { ComponentPropsWithoutRef } from "react";
import type { MDXComponents } from "mdx/types";

function MdxLink({
  children,
  href = "",
  ...props
}: ComponentPropsWithoutRef<"a">) {
  const isExternal = /^https?:\/\//.test(href);

  return (
    <a
      className="mdx-a"
      href={href}
      target={isExternal ? "_blank" : undefined}
      rel={isExternal ? "noopener noreferrer" : undefined}
      {...props}
    >
      {children}
    </a>
  );
}

const mdxComponents: MDXComponents = {
  wrapper: ({ children }) => <>{children}</>,
  h1: ({ children }: ComponentPropsWithoutRef<"h1">) => (
    <h1 className="mdx-h1">{children}</h1>
  ),
  h2: ({ children }: ComponentPropsWithoutRef<"h2">) => (
    <h2 className="mdx-h2">{children}</h2>
  ),
  h3: ({ children }: ComponentPropsWithoutRef<"h3">) => (
    <h3 className="mdx-h3">{children}</h3>
  ),
  h4: ({ children }: ComponentPropsWithoutRef<"h4">) => (
    <h4 className="mdx-h4">{children}</h4>
  ),
  p: ({ children }: ComponentPropsWithoutRef<"p">) => (
    <p className="mdx-p">{children}</p>
  ),
  a: MdxLink,
  ul: ({ children }: ComponentPropsWithoutRef<"ul">) => (
    <ul className="mdx-list">{children}</ul>
  ),
  ol: ({ children }: ComponentPropsWithoutRef<"ol">) => (
    <ol className="mdx-list">{children}</ol>
  ),
  li: ({ children }: ComponentPropsWithoutRef<"li">) => (
    <li className="mdx-li">{children}</li>
  ),
  blockquote: ({ children }: ComponentPropsWithoutRef<"blockquote">) => (
    <blockquote className="mdx-blockquote">{children}</blockquote>
  ),
  code: ({ children }: ComponentPropsWithoutRef<"code">) => (
    <code className="mdx-code">{children}</code>
  ),
  pre: ({ children }: ComponentPropsWithoutRef<"pre">) => (
    <pre className="mdx-pre">{children}</pre>
  ),
  hr: () => <hr className="mdx-hr" />,
  img: (props: ComponentPropsWithoutRef<"img">) => (
    <img className="mdx-img" {...props} alt={props.alt ?? ""} />
  ),
  table: ({ children }: ComponentPropsWithoutRef<"table">) => (
    <div className="mdx-table-wrap">
      <table className="mdx-table">{children}</table>
    </div>
  ),
  th: ({ children }: ComponentPropsWithoutRef<"th">) => <th>{children}</th>,
  td: ({ children }: ComponentPropsWithoutRef<"td">) => <td>{children}</td>,
};

export function useMDXComponents(components: MDXComponents): MDXComponents {
  return {
    ...mdxComponents,
    ...components,
  };
}
