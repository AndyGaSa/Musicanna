/** @type {import('next').NextConfig} */
// next-pwa@5.6 was removed: it is unmaintained, webpack-only (Next 16
// builds with Turbopack) and crashes on load with modern glob versions.
// The web app manifest in public/manifest.json is still linked from
// pages/_document.jsx; no service worker is generated/registered now.
const config = {
  reactStrictMode: true,
  images: {
    remotePatterns: [
      { protocol: 'https', hostname: 'cdn.sanity.io' },
      { protocol: 'https', hostname: 'yt3.googleusercontent.com' },
    ],
  },
  i18n: {
    locales: ['ca', 'en', 'es', 'fr'],
    defaultLocale: 'ca',
    localeDetection: false,
  },
};

module.exports = config;
