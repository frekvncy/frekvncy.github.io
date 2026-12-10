/** @type {import('next').NextConfig} */
const nextConfig = {
  // Static HTML export to ./out, for GitHub Pages.
  output: "export",
  images: { unoptimized: true },
};

export default nextConfig;
