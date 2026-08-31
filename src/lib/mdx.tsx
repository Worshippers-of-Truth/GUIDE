import Link from "next/link";
import { MDXRemote } from "next-mdx-remote/rsc";
import type { ComponentPropsWithoutRef, ReactNode } from "react";
import remarkGfm from "remark-gfm";
import { slugifyHeading } from "./content";

function textOf(node: ReactNode): string {
  if (typeof node === "string" || typeof node === "number") return String(node);
  if (Array.isArray(node)) return node.map(textOf).join("");
  if (node && typeof node === "object" && "props" in node) {
    return textOf((node as { props: { children?: ReactNode } }).props.children);
  }
  return "";
}

function Heading({
  as: Tag,
  children,
  ...props
}: { as: "h2" | "h3"; children?: ReactNode } & ComponentPropsWithoutRef<"h2">) {
  const id = props.id || slugifyHeading(textOf(children));
  return (
    <Tag id={id} className="scroll-mt-28">
      {children}
    </Tag>
  );
}

function Callout({ children }: { children: ReactNode }) {
  return <aside className="guide-callout">{children}</aside>;
}

function Todo({ children }: { children: ReactNode }) {
  return <aside className="guide-todo">{children}</aside>;
}

const components = {
  Callout,
  Todo,
  h2: (props: ComponentPropsWithoutRef<"h2">) => <Heading as="h2" {...props} />,
  h3: (props: ComponentPropsWithoutRef<"h3">) => <Heading as="h3" {...props} />,
  a: ({ href, children, ...props }: ComponentPropsWithoutRef<"a">) => {
    if (href?.startsWith("/")) {
      return (
        <Link href={href} {...props}>
          {children}
        </Link>
      );
    }
    return (
      <a
        href={href}
        {...props}
        rel={href?.startsWith("http") ? "noreferrer" : undefined}
      >
        {children}
      </a>
    );
  },
};

export function GuideMdx({ source }: { source: string }) {
  return (
    <MDXRemote
      source={source}
      components={components}
      options={{
        mdxOptions: {
          remarkPlugins: [remarkGfm],
        },
      }}
    />
  );
}
