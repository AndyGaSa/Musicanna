import { GlobalRegistrator } from '@happy-dom/global-registrator';
GlobalRegistrator.register({
  url: 'http://localhost/',
  settings: { handleDisabledFileLoadingAsSuccess: true },
});

// Dynamic imports: @testing-library/dom binds `screen` to document at import
// time, so it must load only after happy-dom globals are registered.
const { expect, afterEach, mock } = await import('bun:test');
const matchers = await import('@testing-library/jest-dom/matchers');
const { cleanup } = await import('@testing-library/react');
const React = (await import('react')).default;
expect.extend(matchers);
afterEach(() => cleanup());

window.matchMedia =
  window.matchMedia ||
  function () {
    return {
      matches: false,
      addListener: function () {},
      removeListener: function () {},
      addEventListener: function () {},
      removeEventListener: function () {},
    };
  };

// Module mocks (Bun equivalent of the old jest.mock calls in each suite).
// Registered in preload so they apply before any test file imports them.
const router = {
  query: {},
  push: mock(() => {}),
  asPath: '/test-path',
  locale: 'ca',
  events: { on: mock(() => {}), off: mock(() => {}) },
};
mock.module('next/router', () => ({
  useRouter: mock(() => router),
}));
mock.module('next/image', () => ({
  default: function MockImage(props) {
    const { src, alt, ...rest } = props;
    return React.createElement('img', {
      src: typeof src === 'string' ? src : src?.src,
      alt: alt || '',
      ...rest,
    });
  },
}));
mock.module('@vercel/analytics/react', () => ({
  Analytics: () => null,
}));
const imageBuilder = {
  width: () => imageBuilder,
  height: () => imageBuilder,
  url: () => 'https://example.com/image.jpg',
};
mock.module('../sanity', () => ({
  config: {},
  sanityClient: {
    fetch: mock(async () => ({
      categories: [
        { title: 'Test Category', subtitle: 'Test Category Subtitle' },
      ],
      contact: [
        {
          title: 'Test Contact',
          subtitle: 'Test Contact Subtitle',
          body: [
            {
              _type: 'block',
              children: [{ _type: 'span', text: 'Test Body Text', marks: [] }],
              markDefs: [],
              style: 'normal',
            },
          ],
        },
      ],
    })),
  },
  urlFor: () => imageBuilder,
}));
// Next/webpack resolves absolute "/public/..." asset imports; Bun does not.
for (const asset of [
  '/public/cat.svg',
  '/public/en.svg',
  '/public/es.svg',
  '/public/fr.svg',
  '/public/images/legacyLogo.png',
  '/public/images/legacyLogoMusicannaWhite.svg',
]) {
  mock.module(asset, () => ({
    default: { src: asset.replace('/public', ''), width: 100, height: 100 },
  }));
}
