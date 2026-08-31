export type NavGroup = {
  title: string;
  items: { slug: string; href: string; title: string }[];
};

export const NAV: NavGroup[] = [
  {
    title: "Start",
    items: [
      { slug: "index", href: "/", title: "Home" },
      { slug: "start-here", href: "/start-here", title: "Start here" },
      { slug: "todo", href: "/todo", title: "What is left" },
      { slug: "faq", href: "/faq", title: "FAQ" },
      { slug: "logins", href: "/logins", title: "Logins" },
    ],
  },
  {
    title: "The shop",
    items: [
      { slug: "buy-now", href: "/buy-now", title: "Buy Now" },
      { slug: "day-to-day", href: "/day-to-day", title: "Day to day" },
      { slug: "packing", href: "/packing", title: "Pack a tee" },
      { slug: "printify", href: "/printify", title: "Printify" },
      { slug: "pirate-ship", href: "/pirate-ship", title: "Pirate Ship" },
      { slug: "stripe", href: "/stripe", title: "Stripe" },
      { slug: "email", href: "/email", title: "Order email" },
    ],
  },
  {
    title: "The house",
    items: [
      { slug: "dashboard", href: "/dashboard", title: "Dashboard" },
      {
        slug: "what-you-can-edit",
        href: "/what-you-can-edit",
        title: "What you can edit",
      },
      { slug: "four-ways-in", href: "/four-ways-in", title: "Four Ways In" },
      { slug: "videos", href: "/videos", title: "YouTube + Videos" },
      { slug: "teachings", href: "/teachings", title: "Teachings" },
      { slug: "rooms", href: "/rooms", title: "Rooms" },
      { slug: "nurtur", href: "/nurtur", title: "NURTUR" },
      {
        slug: "when-something-breaks",
        href: "/when-something-breaks",
        title: "When something breaks",
      },
    ],
  },
];

export const CHAPTER_SLUGS = NAV.flatMap((group) =>
  group.items.map((item) => item.slug),
);

export function chapterHref(slug: string): string {
  return slug === "index" ? "/" : `/${slug}`;
}

export function findChapter(slug: string) {
  for (const group of NAV) {
    const item = group.items.find((entry) => entry.slug === slug);
    if (item) return item;
  }
  return undefined;
}

export function neighbors(slug: string) {
  const flat = NAV.flatMap((group) => group.items);
  const index = flat.findIndex((item) => item.slug === slug);
  return {
    prev: index > 0 ? flat[index - 1] : undefined,
    next: index >= 0 && index < flat.length - 1 ? flat[index + 1] : undefined,
  };
}
