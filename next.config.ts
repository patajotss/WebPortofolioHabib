import type { NextConfig } from 'next';
import createNextIntlPlugin from 'next-intl/plugin';

const withNextIntl = createNextIntlPlugin();
const nextConfig: NextConfig = {
  // Keep the existing project instructions under the repository owner's control.
  agentRules: false,
  experimental: { agentUpgrade: false, globalNotFound: true },
};

export default withNextIntl(nextConfig);
