import { readFileSync} from 'node:fs'
import { join } from 'node:path'
import { defineConfig } from 'vitepress'

export default defineConfig({
  title: 'Pin Rui',
  description: 'Personal site of Ho Pin Rui',
  head: [
    ['style', {},`
      html .vp-doc a { text-decoration: none; }
      html .vp-doc a:hover { text-decoration: underline; }

      html .modules-page .vp-doc table { display: table; width: 100%; margin: 8px 0 24px; }
      html .modules-page .vp-doc thead { display: none; }
      html .modules-page .vp-doc tr { background: none; border: 0;}
      html .modules-page .vp-doc td { border: 0; padding: 2px 0;}
      
      html .vp-doc .meta { display: flex; flex-wrap: wrap; gap: 4px 20px; color: var(--vp-c-text-2); font-size: 14px; margin-top: -8px; }
      `]
  ],
  transformPageData(pageData, { siteConfig }) {
    const text = readFileSync(join(siteConfig.srcDir, pageData.relativePath), 'utf-8')
    const words = text.replace(/```[\s\S]*?```/g, '').split(/\s+/).filter(Boolean).length
    pageData.frontmatter.readingTime = Math.max(1, Math.round(words / 200))
  },
  themeConfig: {
    nav: [
      { text: 'About', link: '/about' },
      { text: 'Projects', link: '/projects/' },
      { text: 'Modules', link: '/modules/'}
    ],
    socialLinks: [
      { icon: 'github', link: 'https://github.com/Pin-Rui-CS' }
      // TODO: LinkedIn, e.g. { icon: 'linkedin', link: '...' }
    ]
  }
})