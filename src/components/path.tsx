import type { ReactNode } from "react";

export function Path({ children }: { children: ReactNode }) {
  return <ol className="guide-path">{children}</ol>;
}

export function PathStep({ children }: { children: ReactNode }) {
  return <li>{children}</li>;
}
