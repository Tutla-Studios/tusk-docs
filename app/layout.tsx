import type { Metadata } from "next";
import "@tutla/design/styles";
import "./site.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://tusk.tutla.net"),
  title: "TuSK: Skript for Discord",
  description:
    "TuSK is a free, open source language for Discord bots that reads like English. Write a script, run it yourself or host it on TuskCord.",
  icons: { icon: "/logo.png" },
  openGraph: {
    title: "TuSK: Skript for Discord",
    description: "Make Discord bots in a language that reads like English.",
    url: "https://tusk.tutla.net",
    images: ["/banner.png"],
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
