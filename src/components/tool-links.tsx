import type { ToolLink } from "@/lib/chapters";

export function ToolLinks({ tools }: { tools?: ToolLink[] }) {
  if (!tools?.length) return null;

  return (
    <div className="mt-6 flex flex-wrap gap-2">
      {tools.map((tool) => {
        const internal = tool.href.startsWith("/");
        return (
          <a
            key={`${tool.label}-${tool.href}`}
            href={tool.href}
            {...(internal ? {} : { target: "_blank", rel: "noreferrer" })}
            className="inline-flex min-h-11 items-center border border-gold bg-gold px-4 py-2 text-[0.95rem] font-semibold text-[#fbf8f0] hover:bg-gold-deep"
          >
            {tool.label}
            {internal ? null : (
              <span aria-hidden className="ml-1.5 text-sm">
                {" "}
                ↗
              </span>
            )}
          </a>
        );
      })}
    </div>
  );
}
