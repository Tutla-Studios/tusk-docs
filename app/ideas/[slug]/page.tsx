import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Badge, Button, Eyebrow } from "@tutla/design/primitives";
import { Terminal } from "@tutla/design/components";
import { Chrome } from "../Chrome";
import { IDEAS, ideaBySlug } from "../data";
import { TUSKCORD, docs } from "../../links";

export const dynamicParams = false;

export function generateStaticParams() {
  return IDEAS.map((i) => ({ slug: i.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const i = ideaBySlug((await params).slug);
  if (!i) return {};
  const title = `${i.title} bot for Discord: how to make one in TuSK`;
  return {
    title,
    description: `${i.summary} The idea, the TuSK code and ways to make it yours, with a free one-click start on TuskCord.`,
    alternates: { canonical: `/ideas/${i.slug}` },
    openGraph: { title, url: `https://tusk.tutla.net/ideas/${i.slug}`, images: ["/banner.png"] },
  };
}

function Rich({ text }: { text: string }) {
  return (
    <>
      {text.split(/(`[^`]+`)/g).map((p, n) => (p.startsWith("`") ? <code key={n}>{p.slice(1, -1)}</code> : <span key={n}>{p}</span>))}
    </>
  );
}

export default async function IdeaPage({ params }: { params: Promise<{ slug: string }> }) {
  const i = ideaBySlug((await params).slug);
  if (!i) notFound();
  const [mainName, mainCode] = Object.entries(i.files)[0];
  const open = `${TUSKCORD}/dashboard?template=${i.slug}`;
  const others = IDEAS.filter((o) => o.slug !== i.slug && o.category === i.category).slice(0, 3);
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "HowTo",
    name: `Make a ${i.title.toLowerCase()} bot for Discord in TuSK`,
    description: i.summary,
    tool: [{ "@type": "HowToTool", name: "TuSK" }, { "@type": "HowToTool", name: "TuskCord" }],
    step: [
      ...i.setup.map((s) => ({ "@type": "HowToStep", text: s.replace(/`/g, "") })),
      { "@type": "HowToStep", text: `Add ${mainName} to your bot and start it.`, url: open },
    ],
  };
  return (
    <Chrome>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <section className="section page-top idea">
        <p className="crumbs">
          <a href="/ideas">Bot ideas</a> / {i.category}
        </p>
        <Eyebrow variant="gold">Bot idea</Eyebrow>
        <h1 className="page-title">{i.title}</h1>
        <p className="lead">{i.summary}</p>

        <h2>Who it&apos;s for</h2>
        <p>{i.who}</p>

        <h2>The idea</h2>
        <p>{i.intro}</p>

        <h2>The code</h2>
        <Terminal title={mainName} lines={mainCode.trimEnd().split("\n")} />
        {Object.keys(i.files).length > 1 ? <p className="small">It comes with {Object.keys(i.files).length - 1} more file on TuskCord.</p> : null}

        <h2>How it works</h2>
        <ul>
          {i.how.map((h) => (
            <li key={h}>
              <Rich text={h} />
            </li>
          ))}
        </ul>

        <h2>Make it yours</h2>
        <ul>
          {i.variations.map((v) => (
            <li key={v}>
              <Rich text={v} />
            </li>
          ))}
        </ul>
        <p className="small">
          Stuck on a word? Every effect and event is in the <a href={docs("reference")}>TuSK reference</a>.
        </p>

        <div className="open-box">
          <div>
            <strong>Try it in your server</strong>
            <span>
              {i.needsWeb
                ? "This one calls a website, so on TuskCord it needs Premium or the one-time Web Access purchase."
                : "Free on TuskCord. Sign in with your Tutla account, paste your bot token and press start."}
            </span>
          </div>
          <Button variant="accent" href={open}>
            Open in TuskCord
          </Button>
        </div>

        {others.length ? (
          <>
            <h2>More {i.category.toLowerCase()} ideas</h2>
            <div className="idea-grid">
              {others.map((o) => (
                <a key={o.slug} href={`/ideas/${o.slug}`} className="idea-card">
                  <strong>{o.title}</strong>
                  <span>{o.summary}</span>
                </a>
              ))}
            </div>
          </>
        ) : null}
        <p style={{ marginTop: 30 }}>
          <Badge variant="outline">{i.category}</Badge>
        </p>
      </section>
    </Chrome>
  );
}
