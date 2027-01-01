import { defineConfig, loadEnv, type Plugin } from 'vite'
import react from '@vitejs/plugin-react'

/**
 * Public URL of the site, with no hard-coded guess:
 * VITE_SITE_URL if you set it, else the production domain Vercel provides at build time, else none.
 */
function resolveSiteUrl(env: Record<string, string>): string {
  const vercel = env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${env.VERCEL_PROJECT_PRODUCTION_URL}` : ''
  return (env.VITE_SITE_URL || vercel).replace(/\/$/, '')
}

/** Fills in absolute URLs and emits sitemap.xml / robots.txt. Without a URL, URL-dependent tags are dropped. */
function seo(siteUrl: string): Plugin {
  let ssr = false
  return {
    name: 'seo',
    configResolved: (c) => {
      ssr = !!c.build.ssr
    },
    transformIndexHtml(html) {
      if (siteUrl) return html.replaceAll('__SITE_URL__', siteUrl).replace(/ *<!--seo-(start|end)-->\n/g, '')
      return html
        .replace(/ *<!--seo-start-->[\s\S]*?<!--seo-end-->\n/, '')
        .replace(/ *<(link rel="canonical"|meta property="og:url")[^>]*>\n/g, '')
        .replaceAll('__SITE_URL__', '')
    },
    generateBundle() {
      if (ssr) return
      const sitemap = siteUrl ? `\nSitemap: ${siteUrl}/sitemap.xml\n` : ''
      this.emitFile({ type: 'asset', fileName: 'robots.txt', source: `User-agent: *\nAllow: /\n${sitemap}` })
      if (siteUrl)
        this.emitFile({
          type: 'asset',
          fileName: 'sitemap.xml',
          source: `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n  <url><loc>${siteUrl}/</loc></url>\n</urlset>\n`,
        })
    },
  }
}

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '')
  return {
    plugins: [react(), seo(resolveSiteUrl(env))],
    define: { __BUILD_YEAR__: new Date().getFullYear() },
    build: { target: 'es2020', cssCodeSplit: false },
  }
})
