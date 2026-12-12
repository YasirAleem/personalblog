import { defineConfig } from 'astro/config'
import pure from 'astro-pure'
import config from './src/site.config'

// Keep canonical URLs on the production domain even for Vercel previews.
const productionHost = process.env.VERCEL_PROJECT_PRODUCTION_URL || process.env.VERCEL_URL

export default defineConfig({
  site: process.env.SITE_URL || (productionHost ? `https://${productionHost}` : 'http://localhost:4321'),
  trailingSlash: 'never',
  markdown: { shikiConfig: { themes: { light: 'github-light', dark: 'github-dark' } } },
  integrations: [pure(config)]
})
