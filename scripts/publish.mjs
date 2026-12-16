// next build writes the static export to out/. The server for tusk.tutla.net publishes build/,
// as it did for the old Docusaurus site, so the export moves there.
import { rmSync, renameSync, existsSync } from "node:fs";

if (!existsSync("out")) {
  console.error("publish: next build wrote no out/ folder");
  process.exit(1);
}
rmSync("build", { recursive: true, force: true });
renameSync("out", "build");
console.log("publish: static site is in build/");
