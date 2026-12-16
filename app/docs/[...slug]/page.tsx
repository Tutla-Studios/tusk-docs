import { docs } from "../../links";

// The old Docusaurus site served the docs at tusk.tutla.net/docs/... Those pages now live on the wiki,
// so each old address gets a small page that sends the reader to the same page there.
const moved: Record<string, string> = {
  home: "",
  install: "install",
  setup: "setup",
  scripting: "scripting",
  wimp: "wimp",
  modding: "modding",
  "reference/effects": "reference/effects",
  "basic/tokens": "basic/tokens",
  "basic/expressions": "basic/expressions",
  "basic/variable": "basic/variable",
  "basic/effects": "basic/effects",
  "basic/if": "basic/if",
  "basic/loops": "basic/loops",
  "basic/functions": "basic/functions",
};

export const dynamicParams = false;

export function generateStaticParams() {
  return Object.keys(moved).map((path) => ({ slug: path.split("/") }));
}

export default async function Moved({ params }: { params: Promise<{ slug: string[] }> }) {
  const { slug } = await params;
  const target = docs(moved[slug.join("/")] ?? "");
  return (
    <>
      <meta httpEquiv="refresh" content={`0; url=${target}`} />
      <link rel="canonical" href={target} />
      <main className="redirect">
        <p>
          The TuSK docs have moved to Tutla Wiki.<br />
          <a href={target}>Go to the new page</a>
        </p>
      </main>
    </>
  );
}
