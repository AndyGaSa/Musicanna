# Next.js + Tailwind CSS Example

This website use [Tailwind CSS](https://tailwindcss.com/) [(v3.2)](https://tailwindcss.com/blog/tailwindcss-v3-2) with Next.js.

## How to use

Execute [`create-next-app`](https://github.com/vercel/next.js/tree/canary/packages/create-next-app) with [npm](https://docs.npmjs.com/cli/init), [Yarn](https://yarnpkg.com/lang/en/docs/cli/create/), or [pnpm](https://pnpm.io) to bootstrap the example:

```bash
npx create-next-app --example with-tailwindcss with-tailwindcss-app
```

```bash
yarn create next-app --example with-tailwindcss with-tailwindcss-app
```

```bash
pnpm create next-app --example with-tailwindcss with-tailwindcss-app
```

Deploy it to the cloud with [Vercel](https://vercel.com/new?utm_source=github&utm_medium=readme&utm_campaign=next-example) ([Documentation](https://nextjs.org/docs/deployment)).

## Tooling (Bun)

Install stays npm (`package-lock.json`, Vercel); tests/lint/format/check run on Bun:

```bash
bun run test       # bun test (happy-dom + module mocks in test/setup.js)
bun run lint       # oxlint
bun run check      # next typegen + tsc --noEmit
bun run fmt        # oxfmt (fmt:check to verify only)
```

The Sanity Studio in `musicanna/` keeps its own package/tooling.
