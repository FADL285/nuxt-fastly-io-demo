# nuxt-fastly-io-demo

> Workaround demo for [nuxt/image#2140](https://github.com/nuxt/image/pull/2140) — until the PR is merged and released.

The built-in `fastly` provider in `@nuxt/image` breaks when `src` is an absolute URL. This project demonstrates a drop-in custom provider (`fastly-io`) that fixes the issue.

See [`app/providers/README.md`](./app/providers/README.md) for the full fix details and how to copy it into your own project.

## Setup

```bash
pnpm install
```

## Development

```bash
pnpm dev
```

## When to remove

Once [PR #2140](https://github.com/nuxt/image/pull/2140) is merged and a new version of `@nuxt/image` is released, replace the custom provider with the built-in `fastly` provider.
