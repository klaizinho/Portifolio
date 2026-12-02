/** Static export for GitHub Pages. The site lives at https://klaizinho.github.io/Portifolio/,
 *  so every path is prefixed with BASE_PATH (set BASE_PATH="" for a custom domain or a user site). */
const basePath = process.env.BASE_PATH ?? "/Portifolio";

/** @type {import('next').NextConfig} */
const nextConfig = {
  output: "export",
  basePath,
  trailingSlash: true,
  images: { unoptimized: true },
  env: { NEXT_PUBLIC_BASE_PATH: basePath },
};

export default nextConfig;
