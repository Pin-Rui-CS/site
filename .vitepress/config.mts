import { defineConfig } from 'vitepress'

export default defineConfig({
  title: 'Pin Rui',
  description: 'Personal site of Ho Pin Rui',
  themeConfig: {
    nav: [
      { text: 'About', link: '/about' },
      { text: 'Projects', link: '/projects' },
      { text: 'Log', link: '/log' }
    ],
    socialLinks: [
      { icon: 'github', link: 'https://github.com/Pin-Rui-CS' }
      // TODO: LinkedIn, e.g. { icon: 'linkedin', link: '...' }
    ]
  }
})