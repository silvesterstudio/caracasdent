/** @type {import('next').NextConfig} */
const nextConfig = {
  // Every page is static, so the build writes plain files to `out/`,
  // which Cloudflare Pages (or any static host) can serve.
  output: "export",
};

export default nextConfig;
