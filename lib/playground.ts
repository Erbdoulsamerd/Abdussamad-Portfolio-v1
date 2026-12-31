export type ToolLink = { label: string; href: string };

export type Tool = {
  slug: string;
  name: string;
  /** One line under the name: what it is. */
  strap: string;
  body: string;
  facts: readonly { key: string; value: string }[];
  /** 1920 × 1080 still. Also the poster for `video` and the cover for `embed`. */
  image: string;
  imageAlt: string;
  /** Silent loop that plays while it is on screen. */
  video?: string;
  /** A live build that may be framed. Loads only when someone asks for it. */
  embed?: string;
  links: readonly ToolLink[];
};

/** Things built for their own sake. Order here is the order on the page. */
export const tools: readonly Tool[] = [
  {
    slug: 'wired-glass',
    name: 'Wired Glass',
    strap: 'A rainy window to sit behind.',
    body: 'A pane of pebbled, wired glass with rain running down the front and a garden behind it. Light follows the pointer, dragging tilts the pane, and a lofi player generates its music live in the browser.',
    facts: [
      { key: 'Runs on', value: 'Any browser' },
      { key: 'Built with', value: 'Three.js, Web Audio' },
      { key: 'Year', value: '2026' },
    ],
    image: '/assets/img/playground/wired-glass.jpg',
    imageAlt: 'Raindrops on pebbled wired glass with a blurred green garden behind it',
    embed: 'https://wired-glass.vercel.app',
    links: [
      { label: 'Open Wired Glass', href: 'https://wired-glass.vercel.app' },
      { label: 'Source', href: 'https://github.com/Erbdoulsamerd/wired-glass' },
    ],
  },
  {
    slug: 'atlas',
    name: 'Atlas',
    strap: 'Every image on your Mac, in one place.',
    body: 'Atlas finds the pictures scattered across a Mac and arranges them as a globe, a colour gradient, a helix or a galaxy. It tags what is in each one, so a lost T-shirt design is one filter away. Nothing leaves the machine.',
    facts: [
      { key: 'Runs on', value: 'Apple silicon, macOS 15 or later' },
      { key: 'Built with', value: 'Swift, Metal' },
      { key: 'Year', value: '2026' },
    ],
    image: '/assets/img/playground/atlas.jpg',
    imageAlt: 'Thousands of small pictures arranged by colour into a spiral galaxy in Atlas',
    video: '/assets/video/atlas.mp4',
    links: [
      { label: 'Get Atlas for Mac', href: 'https://github.com/Erbdoulsamerd/atlas/releases/latest' },
      { label: 'Source', href: 'https://github.com/Erbdoulsamerd/atlas' },
    ],
  },
  {
    slug: 'money-goals',
    name: 'Money Goals',
    strap: 'What came in, what went out, what to save.',
    body: 'A tracker that checks your records against a bank statement, then works out what to put aside each month for the things you want. Statements are read in the browser and never uploaded.',
    facts: [
      { key: 'Runs on', value: 'Any browser, offline' },
      { key: 'Built with', value: 'Plain HTML and JavaScript' },
      { key: 'Year', value: '2026' },
    ],
    image: '/assets/img/playground/money-goals.jpg',
    imageAlt: 'Money Goals overview with sample figures: money left this month, a savings goal and spending by category',
    links: [{ label: 'View on GitHub', href: 'https://github.com/Erbdoulsamerd/money-goals' }],
  },
];
