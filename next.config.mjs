/** Static export, published to GitHub Pages (https://klaizinho.github.io/Portifolio/) and Vercel.
 *  Every path is prefixed with the base path below. */
// On Vercel the site sits at the domain root; on GitHub Pages it lives under /Portifolio.
const basePath = process.env.BASE_PATH ?? (process.env.VERCEL ? "" : "/Portifolio");

/** @type {import('next').NextConfig} */
const nextConfig = {
  output: "export",
  basePath,
  trailingSlash: true,
  images: { unoptimized: true },
  env: { NEXT_PUBLIC_BASE_PATH: basePath },
};

export default nextConfig;
