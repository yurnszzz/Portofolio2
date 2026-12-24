import { defineConfig } from 'vite'
import { resolve, dirname } from 'node:path'
import { fileURLToPath } from 'node:url'

const __dirname = dirname(fileURLToPath(import.meta.url))

const HOME_ALIASES = new Set(['/home', '/home/', '/work', '/work/', '/my-story', '/my-story/'])
const SUBPAGES = new Set(['it-audit', 'data-science', 'publication', 'web-dev', 'legal', 'ability-card'])

function rewriteRoutes(req, _res, next) {
  const rawUrl = req.url || '/'
  const qIndex = rawUrl.indexOf('?')
  const pathname = qIndex >= 0 ? rawUrl.slice(0, qIndex) : rawUrl
  const search = qIndex >= 0 ? rawUrl.slice(qIndex) : ''

  if (HOME_ALIASES.has(pathname)) {
    req.url = '/index.html' + search
    next()
    return
  }

  const trimmed = pathname.replace(/^\/+|\/+$/g, '')
  if (SUBPAGES.has(trimmed)) {
    req.url = `/${trimmed}/index.html` + search
    next()
    return
  }

  next()
}

const mpaRoutePlugin = {
  name: 'hasan-sr-mpa-routes',
  configureServer(server) {
    server.middlewares.use(rewriteRoutes)
  },
  configurePreviewServer(server) {
    server.middlewares.use(rewriteRoutes)
  },
}

export default defineConfig({
  appType: 'mpa',
  plugins: [mpaRoutePlugin],
  build: {
    rollupOptions: {
      input: {
        main: resolve(__dirname, 'index.html'),
        itAudit: resolve(__dirname, 'it-audit/index.html'),
        dataScience: resolve(__dirname, 'data-science/index.html'),
        publication: resolve(__dirname, 'publication/index.html'),
        webDev: resolve(__dirname, 'web-dev/index.html'),
        legal: resolve(__dirname, 'legal/index.html'),
        abilityCard: resolve(__dirname, 'ability-card/index.html'),
      },
    },
  },
})
