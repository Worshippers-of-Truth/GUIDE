export type ToolLink = {
  label: string;
  href: string;
};

export type NavItem = {
  slug: string;
  href: string;
  title: string;
  blurb: string;
  also?: string[];
  tools?: ToolLink[];
  related?: string[];
};

export type NavGroup = {
  title: string;
  summary: string;
  items: NavItem[];
};

const SHOP = "https://www.worshippersoftruth.com";

const login = {
  label: "Open the login page",
  href: `${SHOP}/auth/login`,
};

const dashboard = {
  label: "Open the shop dashboard",
  href: `${SHOP}/dashboard`,
};

const orders = {
  label: "Open Orders",
  href: `${SHOP}/dashboard/orders`,
};

export const JOBS: { href: string; title: string; blurb: string }[] = [
  {
    href: "/start-here",
    title: "First time here",
    blurb: "Five minutes. Open the dashboard and confirm you are in.",
  },
  {
    href: "/logins",
    title: "I need a password",
    blurb: "Shop words live in a private file. This guide never prints them.",
  },
  {
    href: "/day-to-day",
    title: "A sale came in",
    blurb: "Audiobook or tee — what to do after someone pays.",
  },
  {
    href: "/packing",
    title: "Pack a shirt and the book",
    blurb: "Hardcover in the same box. Then a Pirate Ship label to the buyer.",
  },
  {
    href: "/videos",
    title: "Put a teaching on the site",
    blurb:
      "Upload on YouTube, then paste the link. Do not upload the file here.",
  },
  {
    href: "/when-something-breaks",
    title: "Something looks wrong",
    blurb: "Try these before a refund.",
  },
];

export const NAV: NavGroup[] = [
  {
    title: "Start",
    summary: "First login, passwords, what’s left",
    items: [
      {
        slug: "index",
        href: "/",
        title: "Home",
        blurb: "Pick a job. You do not need to read this book in order.",
        also: ["home", "front", "overview", "start"],
        related: ["start-here", "todo", "logins", "day-to-day"],
        tools: [dashboard],
      },
      {
        slug: "start-here",
        href: "/start-here",
        title: "Start here",
        blurb: "First time. Five minutes. Confirm the shop tools open.",
        also: ["first", "begin", "login", "yahovah", "new"],
        tools: [login, dashboard],
        related: ["logins", "todo", "dashboard", "day-to-day"],
      },
      {
        slug: "todo",
        href: "/todo",
        title: "What is left",
        blurb: "Unfinished house chores. Stripe live keys come first.",
        also: ["left", "stripe", "live", "unfinished", "soon", "todo"],
        related: ["stripe", "logins", "packing"],
        tools: [login],
      },
      {
        slug: "faq",
        href: "/faq",
        title: "FAQ",
        blurb: "A real question, in plain words.",
        also: ["question", "why", "opening", "soon", "441", "email"],
        related: ["logins", "todo", "rooms"],
      },
      {
        slug: "logins",
        href: "/logins",
        title: "Logins",
        blurb: "Where the passwords live. This page never prints them.",
        also: ["password", "github", "word", "yahovah", "login"],
        tools: [
          {
            label: "Download the passwords file",
            href: "https://github.com/Worshippers-of-Truth/WORSHIPPERSOFTRUTH.COM/blob/preview/docs/team/WOT-TEAM-LOGINS.txt",
          },
          dashboard,
        ],
        related: ["start-here", "dashboard"],
      },
    ],
  },
  {
    title: "Shop",
    summary: "Sales, packing, labels, money",
    items: [
      {
        slug: "buy-now",
        href: "/buy-now",
        title: "Buy Now",
        blurb: "How a shopper pays, and what they get.",
        also: ["checkout", "cart", "shopper", "pay", "4.41", "30", "guest"],
        tools: [{ label: "Open the shop", href: `${SHOP}/shop` }],
        related: ["day-to-day", "stripe", "packing"],
      },
      {
        slug: "day-to-day",
        href: "/day-to-day",
        title: "Day to day",
        blurb: "A sale came in. What to do next.",
        also: ["sale", "order", "daily", "sold", "weekly"],
        tools: [dashboard, orders],
        related: [
          "packing",
          "printify",
          "pirate-ship",
          "when-something-breaks",
        ],
      },
      {
        slug: "packing",
        href: "/packing",
        title: "Pack a tee",
        blurb: "Shirt arrived. Hardcover in the box. Label to the buyer.",
        also: ["pack", "shirt", "hardcover", "book", "box", "tee", "ship"],
        tools: [
          orders,
          { label: "Open Pirate Ship", href: "https://ship.pirateship.com" },
        ],
        related: ["printify", "pirate-ship", "day-to-day"],
      },
      {
        slug: "printify",
        href: "/printify",
        title: "Printify",
        blurb: "The shirt printer. On hold, sizes, do not auto-print.",
        also: ["print", "hold", "size", "shirt", "28665275", "auto-print"],
        tools: [{ label: "Open Printify", href: "https://printify.com" }],
        related: ["packing", "pirate-ship", "when-something-breaks"],
      },
      {
        slug: "pirate-ship",
        href: "/pirate-ship",
        title: "Pirate Ship",
        blurb: "Shipping labels from a spreadsheet. Not an automatic hookup.",
        also: [
          "label",
          "shipping",
          "postage",
          "usps",
          "xlsx",
          "spreadsheet",
          "tracking",
        ],
        tools: [
          { label: "Open Pirate Ship", href: "https://ship.pirateship.com" },
          orders,
        ],
        related: ["packing", "printify", "day-to-day"],
      },
      {
        slug: "stripe",
        href: "/stripe",
        title: "Stripe",
        blurb: "Real cards, a refund, or a payout question.",
        also: ["money", "refund", "card", "payout", "bank", "live keys", "pay"],
        tools: [
          { label: "Open Stripe", href: "https://dashboard.stripe.com" },
          orders,
        ],
        related: ["todo", "buy-now", "email"],
      },
      {
        slug: "email",
        href: "/email",
        title: "Order email",
        blurb: "A buyer did not get a download or a confirmation.",
        also: ["mail", "resend", "download", "order@", "spam", "inbox"],
        tools: [{ label: "Open Resend", href: "https://resend.com" }],
        related: ["when-something-breaks", "stripe", "logins"],
      },
    ],
  },
  {
    title: "Website",
    summary: "Dashboard, words, videos, rooms",
    items: [
      {
        slug: "dashboard",
        href: "/dashboard",
        title: "Dashboard",
        blurb: "The control panel — orders, Rooms, the MP3, teachings, About.",
        also: ["control", "sidebar", "admin", "login", "overview"],
        tools: [login, dashboard],
        related: ["what-you-can-edit", "logins", "day-to-day"],
      },
      {
        slug: "what-you-can-edit",
        href: "/what-you-can-edit",
        title: "What you can edit",
        blurb: "Which dashboard page changes which public page.",
        also: ["copy", "page", "url", "change", "edit", "map"],
        tools: [dashboard],
        related: ["dashboard", "four-ways-in", "videos"],
      },
      {
        slug: "four-ways-in",
        href: "/four-ways-in",
        title: "Four Ways In",
        blurb: "Change the four gold cards on the homepage.",
        also: ["cards", "homepage", "gold", "ways"],
        tools: [{ label: "Open Four Ways In", href: `${SHOP}/dashboard/ways` }],
        related: ["what-you-can-edit", "rooms"],
      },
      {
        slug: "videos",
        href: "/videos",
        title: "YouTube + Videos",
        blurb:
          "Upload on YouTube, then paste the link. Do not upload the file here.",
        also: ["youtube", "upload", "paste", "channel", "playlist", "unlisted"],
        tools: [
          { label: "Open YouTube Studio", href: "https://studio.youtube.com" },
          {
            label: "Open Videos in the dashboard",
            href: `${SHOP}/dashboard/copy?tab=videos`,
          },
        ],
        related: ["teachings", "rooms", "nurtur"],
      },
      {
        slug: "teachings",
        href: "/teachings",
        title: "Teachings",
        blurb: "The video is already on YouTube. Make it play on the website.",
        also: ["learn", "play", "player", "paste", "library"],
        tools: [
          {
            label: "Open Videos in the dashboard",
            href: `${SHOP}/dashboard/copy?tab=videos`,
          },
          { label: "Open Teachings on the site", href: `${SHOP}/learn` },
        ],
        related: ["videos", "dashboard"],
      },
      {
        slug: "rooms",
        href: "/rooms",
        title: "Rooms",
        blurb: "Hold or open T-POP and NURTUR. Not Coming Soon.",
        also: ["t-pop", "tpop", "hold", "door", "password", "nurtur"],
        tools: [dashboard],
        related: ["videos", "nurtur", "four-ways-in"],
      },
      {
        slug: "nurtur",
        href: "/nurtur",
        title: "NURTUR",
        blurb: "School words plus a file on this site. Not a YouTube paste.",
        also: ["school", "file", "nurture", "pages"],
        tools: [dashboard],
        related: ["rooms", "what-you-can-edit"],
      },
    ],
  },
  {
    title: "Help",
    summary: "When it breaks, this guide’s door",
    items: [
      {
        slug: "when-something-breaks",
        href: "/when-something-breaks",
        title: "When something breaks",
        blurb: "Something looks wrong. Try these before a refund.",
        also: ["broken", "error", "stuck", "help", "wrong", "fix", "blank"],
        related: ["email", "printify", "stripe", "teachings"],
      },
      {
        slug: "settings",
        href: "/settings",
        title: "This guide’s password",
        blurb: "The word that opens this handbook. Not shop passwords.",
        also: ["hold", "door", "hash", "vercel", "guide password", "settings"],
        related: ["logins"],
      },
    ],
  },
];

export const CHAPTER_SLUGS = NAV.flatMap((group) =>
  group.items.map((item) => item.slug),
).filter((slug) => slug !== "settings");

export function allItems(): NavItem[] {
  return NAV.flatMap((group) => group.items);
}

export function chapterHref(slug: string): string {
  return slug === "index" ? "/" : `/${slug}`;
}

export function findChapter(slug: string) {
  return allItems().find((entry) => entry.slug === slug);
}

export function findGroup(slug: string) {
  return NAV.find((group) => group.items.some((entry) => entry.slug === slug));
}

export function neighbors(slug: string) {
  const flat = allItems();
  const index = flat.findIndex((item) => item.slug === slug);
  return {
    prev: index > 0 ? flat[index - 1] : undefined,
    next: index >= 0 && index < flat.length - 1 ? flat[index + 1] : undefined,
  };
}
