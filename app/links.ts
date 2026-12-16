// Where everything on the site points. The docs are written in the TuSK repository (docs/) and
// published on the wiki through its GitHub sync, so this site only links to them.
export const WIKI = "https://wiki.tutla.net/tusk";
export const GITHUB = "https://github.com/Tutla-Studios/Tusk";
export const TUSKCORD = "https://tuskcord.tutla.net";
export const DISCORD = "https://discord.tutla.net";

/** A page of the TuSK docs on the wiki, like docs("reference/effects"). */
export const docs = (path = "") => (path ? `${WIKI}/${path}` : WIKI);
