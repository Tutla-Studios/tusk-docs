import type { Metadata } from "next";
import { Badge, Eyebrow } from "@tutla/design/primitives";
import { Chrome } from "./Chrome";
import { IDEAS } from "./data";
import { TUSKCORD } from "../links";

export const metadata: Metadata = {
  title: "Discord bot ideas you can build in TuSK",
  description: "22 Discord bot ideas, from welcome messages to support tickets and Minecraft server status, each with working TuSK code and a one-click start on TuskCord.",
  alternates: { canonical: "/ideas" },
  openGraph: { title: "Discord bot ideas you can build in TuSK", url: "https://tusk.tutla.net/ideas", images: ["/banner.png"] },
};

export default function Ideas() {
  const categories = [...new Set(IDEAS.map((i) => i.category))];
  return (
    <Chrome>
      <section className="section page-top">
        <Eyebrow variant="gold">Bot ideas</Eyebrow>
        <h1 className="page-title">What should your Discord bot do?</h1>
        <p className="section-intro">
          Twenty-two ideas people actually use, each with the TuSK code to build it. Every one also runs on{" "}
          <a href={TUSKCORD}>TuskCord</a> with a click, so you can try it in your server before you change a line.
        </p>
        {categories.map((c) => (
          <div key={c} style={{ marginBottom: 34 }}>
            <Badge variant="outline">{c}</Badge>
            <div className="idea-grid">
              {IDEAS.filter((i) => i.category === c).map((i) => (
                <a key={i.slug} href={`/ideas/${i.slug}`} className="idea-card">
                  <strong>{i.title}</strong>
                  <span>{i.summary}</span>
                </a>
              ))}
            </div>
          </div>
        ))}
      </section>
    </Chrome>
  );
}
