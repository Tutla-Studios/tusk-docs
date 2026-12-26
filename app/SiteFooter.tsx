import { TutlaFooter, type FooterColumn } from "@tutla/design/components";
import { DISCORD, GITHUB, TUSKCORD, docs } from "./links";

/** TuSK's own footer columns. They come first; the shared Tutla columns follow below. */
const COLUMNS: FooterColumn[] = [
  {
    title: "TuSK",
    links: [
      { label: "Bot ideas", href: "/ideas" },
      { label: "Docs", href: docs(), external: true },
      { label: "Reference", href: docs("reference"), external: true },
      { label: "Install", href: docs("install"), external: true },
    ],
  },
  {
    title: "Community",
    links: [
      { label: "TuskCord", href: TUSKCORD, external: true },
      { label: "TuSK on GitHub", href: GITHUB, external: true },
      { label: "Discord", href: DISCORD, external: true },
    ],
  },
];

/** The footer every page on this site shares: the shared Tutla footer with TuSK's columns first. */
export function SiteFooter() {
  return (
    <TutlaFooter
      brand="tusk"
      brandSuffix=".tutla.net"
      brandHref="/"
      blurb="A plain-English language for Discord bots, by Tutla Studios."
      site="tusk.tutla.net"
      siteColumns={COLUMNS}
      copyright={`© ${new Date().getFullYear()} Tutla. TuSK by Tutla Studios.`}
    />
  );
}
