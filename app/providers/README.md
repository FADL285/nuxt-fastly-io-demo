# Custom `fastly-io` Provider

Drop-in workaround for [PR #2140](https://github.com/nuxt/image/pull/2140) — fixes the built-in `fastly` provider to handle absolute URLs and preserve existing query params.

## What it fixes

The built-in `fastly` provider uses `joinURL(baseURL, src)` which produces malformed URLs when `src` is already an absolute URL (e.g., from a CMS returning full CDN URLs):

| Input | Built-in (broken) | This provider (fixed) |
|-------|-------------------|-----------------------|
| `src="https://media.store.com/img.jpg"` | `https://cdn.com/https:/media.store.com/img.jpg?width=300` ❌ | `https://media.store.com/img.jpg?width=300` ✅ |
| `src="https://media.store.com/img.jpg?v=1"` | `...?v=1?width=300` ❌ | `...?v=1&width=300` ✅ |
| `src="/img.jpg"` | `https://cdn.com/img.jpg?width=300` ✅ | `https://cdn.com/img.jpg?width=300` ✅ |

## Installation

1. Copy `fastly-io.ts` into your project's providers directory (e.g., `app/providers/fastly-io.ts`)

2. Register it in `nuxt.config.ts`:

```ts
export default defineNuxtConfig({
  image: {
    providers: {
      fastlyIo: {
        provider: '~/providers/fastly-io',
        options: {
          baseURL: 'https://your-fastly-domain.com',
        },
      },
    },
  },
})
```

3. Use it in your components:

```vue
<!-- Relative path — baseURL is prepended -->
<NuxtImg provider="fastlyIo" src="/path/to/image.jpg" width="800" height="600" />

<!-- Absolute URL — baseURL is ignored, existing params preserved -->
<NuxtImg provider="fastlyIo" src="https://media.store.com/img.jpg?v=1234" width="400" />

<!-- Responsive sizes -->
<NuxtImg
  provider="fastlyIo"
  src="https://media.store.com/hero.jpg"
  sizes="sm:100vw md:800px lg:1200px"
/>
```

## When to remove

Once PR #2140 is merged and released, remove this custom provider and switch back to the built-in `fastly` provider:

```ts
// nuxt.config.ts — revert to:
image: {
  fastly: {
    baseURL: 'https://your-fastly-domain.com',
  },
}
```
