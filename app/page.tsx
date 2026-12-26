import { Button, Eyebrow, Badge } from "@tutla/design/primitives";
import { BackgroundGrid } from "@tutla/design/animations";
import { Navbar, Footer, FeatureCard, Terminal, CTABanner } from "@tutla/design/components";
import { DISCORD, GITHUB, TUSKCORD, docs } from "./links";

const nav = [
  { label: "Bot ideas", href: "/ideas" },
  { label: "Docs", href: docs(), external: true },
  { label: "Reference", href: docs("reference"), external: true },
  { label: "TuskCord", href: TUSKCORD, external: true, accent: true },
  { label: "GitHub", href: GITHUB, external: true },
];

const example = [
  "# scripts/ping.tusk",
  "on ready toall",
  '    print "The bot is online"',
  "end",
  "",
  "on message",
  '    if event_message\'s content is "!ping" then',
  '        reply to event_message with "Pong!"',
  "    end",
  "end",
];

const features = [
  {
    title: "Reads like English",
    desc: "Scripts are written in plain words: send, reply, wait, if, loop. If you can describe what your bot should do, you can write it.",
  },
  {
    title: "Free and open source",
    desc: "TuSK is MIT licensed. Run it on your own machine, change it, and add your own effects in Python.",
  },
  {
    title: "Everything a bot needs",
    desc: "Events, slash commands, roles, permissions, moderation, files, web requests and a database that keeps data between restarts.",
  },
  {
    title: "Test without Discord",
    desc: "Run a script from the command line with src/compile.py to try out the logic before your bot goes online.",
  },
  {
    title: "Packages with Wimp",
    desc: "Install ready made packages of Python code from inside Discord with /wimp, or publish your own on GitHub.",
  },
  {
    title: "Hosted for you on TuskCord",
    desc: "Don't want to keep a computer running? TuskCord runs TuSK bots for you, with a code editor in the browser.",
  },
];

const compare = [
  ["BotGhost", "Easy to learn, but the useful parts are paid.", "Free to use and customizable all the way down."],
  ["BotDesignerForDiscord", "Similar features, but you pay to host.", "Open source, can read from the web and keep data in a database."],
  ["discord.js and discord.py", "Can do anything, but hard to learn and set up.", "A gentle start, and Python is still there when you need it."],
];

export default function Home() {
  return (
    <>
      <BackgroundGrid />
      <Navbar brand="tusk" brandSuffix=".tutla.net" brandHref="/" links={nav}
        action={<Button variant="accent" size="sm" href={docs("install")}>Get started</Button>} />

      <main className="wrap">
        <section className="hero">
          <div>
            <Eyebrow variant="gold">Skript for Discord</Eyebrow>
            <h1>Make Discord bots in <em>plain English</em>.</h1>
            <p className="lead">
              TuSK is a language for Discord bots that reads the way you would describe them. Write a script, drop it in
              the scripts folder, and your bot runs it. No paid plans, no wall of API docs.
            </p>
            <div className="actions">
              <Button variant="accent" href={docs("install")}>Install TuSK</Button>
              <Button variant="ghost" href={TUSKCORD}>Host it on TuskCord</Button>
            </div>
          </div>
          <Terminal title="ping.tusk" lines={example} />
        </section>

        <section className="section">
          <Badge variant="outline">Why TuSK</Badge>
          <h2>Simple to start, with room to grow</h2>
          <p>
            TuSK was made to be a first language. Start with a two line script, and build up to commands,
            databases and web requests when you need them.
          </p>
          <div className="grid">
            {features.map((f) => <FeatureCard key={f.title} title={f.title} desc={f.desc} />)}
          </div>
        </section>

        <section className="section">
          <Badge variant="outline">Getting started</Badge>
          <h2>Your first bot in three steps</h2>
          <div className="steps">
            <div className="step">
              <h3>Install</h3>
              <p>
                Download TuSK from <a href={GITHUB}>GitHub</a>, run <code>pip install -r requirements.txt</code> and
                put your bot token in <code>token.txt</code>. <a href={docs("install")}>Installation guide</a>
              </p>
            </div>
            <div className="step">
              <h3>Write a script</h3>
              <p>
                Make a <code>.tusk</code> file in the <code>scripts</code> folder. Start with an <code>on message</code> event
                like the one above. <a href={docs("scripting")}>Scripting guide</a>
              </p>
            </div>
            <div className="step">
              <h3>Run it</h3>
              <p>
                Start the bot with <code>python src/main.py</code>, or upload your scripts to TuskCord and let it run them.
                {" "}<a href={docs("setup")}>Setting up your bot</a>
              </p>
            </div>
          </div>
        </section>

        <section className="section">
          <Badge variant="outline">Compared</Badge>
          <h2>Why not something else?</h2>
          <div className="compare-scroll">
            <table className="compare">
              <thead>
                <tr><th>Tool</th><th>The catch</th><th>With TuSK</th></tr>
              </thead>
              <tbody>
                {compare.map(([tool, catchText, tusk]) => (
                  <tr key={tool}><td>{tool}</td><td>{catchText}</td><td>{tusk}</td></tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <section className="section">
          <Badge variant="outline">Bot ideas</Badge>
          <h2>Not sure what to build?</h2>
          <p className="section-intro">
            Welcome messages, support tickets, polls, a Minecraft server status command and 18 more, each with working code you
            can open on TuskCord in one click. <a href="/ideas">See all the bot ideas</a>
          </p>
        </section>

        <section className="section">
          <CTABanner
            title="Read the docs on Tutla Wiki"
            desc="Guides for every part of the language, and a reference of every effect, event and type, built straight from TuSK's code."
            action={<Button variant="accent" href={docs()}>Open the docs</Button>}
          />
        </section>
      </main>

      <Footer links={[
        { label: "Bot ideas", href: "/ideas" },
        { label: "Docs", href: docs(), external: true },
        { label: "TuskCord", href: TUSKCORD, external: true },
        { label: "GitHub", href: GITHUB, external: true },
        { label: "Discord", href: DISCORD, external: true },
      ]}>
        TuSK by Tutla Studios
      </Footer>
    </>
  );
}
