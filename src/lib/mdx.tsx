import Link from "next/link";
import { MDXRemote } from "next-mdx-remote/rsc";
import type { ComponentPropsWithoutRef, ReactNode } from "react";
import remarkGfm from "remark-gfm";
import { Path, PathStep } from "@/components/path";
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
      <a href={`#${id}`} className="guide-heading-anchor">
        {children}
      </a>
    </Tag>
  );
}

function Callout({ children }: { children: ReactNode }) {
  return <aside className="guide-callout">{children}</aside>;
}

function Todo({ children }: { children: ReactNode }) {
  return <aside className="guide-todo">{children}</aside>;
}

function GuideAnchor({
  href,
  children,
  ...props
}: ComponentPropsWithoutRef<"a">) {
  if (href?.startsWith("/")) {
    return (
      <Link href={href} className="guide-link" {...props}>
        {children}
      </Link>
    );
  }

  const external = Boolean(href?.startsWith("http"));
  return (
    <a
      href={href}
      className={external ? "guide-link guide-link-external" : "guide-link"}
      {...props}
      {...(external ? { target: "_blank", rel: "noreferrer" } : undefined)}
    >
      {children}
    </a>
  );
}

const components = {
  Callout,
  Todo,
  Path,
  PathStep,
  h2: (props: ComponentPropsWithoutRef<"h2">) => <Heading as="h2" {...props} />,
  h3: (props: ComponentPropsWithoutRef<"h3">) => <Heading as="h3" {...props} />,
  a: GuideAnchor,
  table: (props: ComponentPropsWithoutRef<"table">) => (
    <div className="guide-table-wrap">
      <table {...props} />
    </div>
  ),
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
