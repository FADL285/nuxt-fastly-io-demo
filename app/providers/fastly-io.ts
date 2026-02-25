import { hasProtocol, joinURL, parseQuery, withQuery } from 'ufo'
import { createOperationsGenerator, defineProvider } from '@nuxt/image/runtime'

const operationsGenerator = createOperationsGenerator({
  valueMap: {
    fit: {
      fill: 'crop',
      inside: 'crop',
      outside: 'crop',
      cover: 'bounds',
      contain: 'bounds',
    },
  },
})

interface FastlyIoOptions {
  baseURL?: string
}

export default defineProvider<FastlyIoOptions>({
  getImage: (src, { modifiers, baseURL = '/' }) => {
    const operations = operationsGenerator(modifiers)
    const operationsQuery = parseQuery(operations)

    if (hasProtocol(src)) {
      return { url: withQuery(src, operationsQuery) }
    }

    return { url: withQuery(joinURL(baseURL, src), operationsQuery) }
  },
})
