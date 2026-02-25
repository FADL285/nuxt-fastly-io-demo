<template>
  <div style="font-family: sans-serif; padding: 2rem;">
    <h1>fastly-io provider demo</h1>
    <p>Workaround for <a href="https://github.com/nuxt/image/pull/2140">PR #2140</a></p>

    <section>
      <h2>Relative path (baseURL prepended)</h2>
      <NuxtImg
        provider="fastlyIo"
        src="/images/sample.jpg"
        width="800"
        height="600"
      />
      <pre>src="/images/sample.jpg" width=800 height=600
→ https://demo.fastly.com/images/sample.jpg?width=800&amp;height=600</pre>
    </section>

    <section>
      <h2>Absolute URL (baseURL ignored, existing params preserved)</h2>
      <NuxtImg
        provider="fastlyIo"
        src="https://demo.fastly.com/images/sample.jpg?v=1"
        width="800"
      />
      <pre>src="https://demo.fastly.com/images/sample.jpg?v=1" width=800
→ https://demo.fastly.com/images/sample.jpg?v=1&amp;width=800</pre>
    </section>
  </div>
</template>
