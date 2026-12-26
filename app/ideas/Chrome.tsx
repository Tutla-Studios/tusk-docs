import { Button } from "@tutla/design/primitives";
import { BackgroundGrid } from "@tutla/design/animations";
import { Navbar } from "@tutla/design/components";
import { GITHUB, TUSKCORD, docs } from "../links";
import { SiteFooter } from "../SiteFooter";

export const nav = [
  { label: "Bot ideas", href: "/ideas" },
  { label: "Docs", href: docs(), external: true },
  { label: "Reference", href: docs("reference"), external: true },
  { label: "TuskCord", href: TUSKCORD, external: true, accent: true },
  { label: "GitHub", href: GITHUB, external: true },
];

/** The navbar, background and footer every page on this site shares. */
export function Chrome({ children }: { children: React.ReactNode }) {
  return (
    <>
      <BackgroundGrid />
      <Navbar brand="tusk" brandSuffix=".tutla.net" brandHref="/" links={nav} action={<Button variant="accent" size="sm" href={docs("install")}>Get started</Button>} />
      <main className="wrap">{children}</main>
      <SiteFooter />
    </>
  );
}
