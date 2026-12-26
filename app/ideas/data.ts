import ideas from "./ideas.json";

/**
 * One page per bot idea. The ideas are the templates in TuskCord's gallery
 * (tuskcord.tutla.net/templates), copied from content/templates in the tuskcord.tutla.net repository,
 * where each one is tested against TuSK. Copy them again when templates change.
 */
export interface Idea {
  slug: string;
  title: string;
  category: string;
  summary: string;
  intro: string;
  how: string[];
  setup: string[];
  needsWeb: boolean;
  files: Record<string, string>;
  who: string;
  variations: string[];
}

export const IDEAS = ideas as unknown as Idea[];
export const ideaBySlug = (slug: string) => IDEAS.find((i) => i.slug === slug);
