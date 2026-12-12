import type { Config, IntegrationUserConfig, ThemeUserConfig } from 'astro-pure/types'

export const theme = {
  title: 'Yasir Aleem',
  author: 'Yasir',
  description: 'Yasir’s portfolio and blog. Web projects and notes on how they’re built.',
  favicon: '/yasir.svg',
  logo: { src: '/yasir.svg', alt: 'Yasir' },
  socialCard: '/social-card.png',
  locale: {
    lang: 'en-US', attrs: 'en_US', dateLocale: 'en-US',
    dateOptions: { day: 'numeric', month: 'short', year: 'numeric' }
  },
  titleDelimiter: '•',
  prerender: true,
  header: { menu: [
    { title: 'Projects', link: '/projects' },
    { title: 'Blog', link: '/blog' }
  ] },
  footer: {
    year: `© ${new Date().getFullYear()}`,
    links: [],
    credits: true,
    social: [{ icon: 'rss', label: 'RSS', href: '/rss.xml' }]
  },
  content: {
    externalLinks: { content: ' ↗', properties: { style: 'user-select:none' } },
    blogPageSize: 8,
    share: ['x', 'bluesky']
  }
} satisfies ThemeUserConfig

export const integ: IntegrationUserConfig = {
  pagefind: true,
  quote: { server: '', target: '' },
  typography: { class: 'prose text-base', blockquoteStyle: 'italic', inlineCodeBlockStyle: 'modern' },
  mediumZoom: { enable: true },
  waline: { enable: false }
}

export default { ...theme, integ } satisfies Config
