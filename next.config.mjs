/** @type {import('next').NextConfig} */
const nextConfig = {
  // A static site: `next build` writes plain HTML to out/, which scripts/publish.mjs moves to build/,
  // the folder the tusk.tutla.net server publishes with nginx.
  output: "export",
  // @tutla/design ships TypeScript source, so Next compiles it here.
  transpilePackages: ["@tutla/design"],
  images: { unoptimized: true },
};

export default nextConfig;
