/** @type {import('next').NextConfig} */
const nextConfig = {
  // Keep `next dev` from writing an AGENTS.md file into the repository.
  agentRules: false,
  experimental: { agentUpgrade: false },
};

export default nextConfig;
