import { defineConfig } from 'vitepress'

// https://vitepress.dev/reference/site-config
export default defineConfig({
  base:"/MyLearningBlog",
  title: "自然语言处理实验室",
  description: "学习经历",
  themeConfig: {
    // https://vitepress.dev/reference/default-theme-config
    nav: [
      { text: '首页', link: '/' },
      { text: '我的笔记', link: '/knowledge/basics' },
      { text: '我的论文', link: '/Kpaper/LARA-MAPE' }
    ],

    sidebar: [
      {
        text: '科研论文',
        items: [
          { text: 'LLM微调', link: '/Kpaper/LARA-MAPE' },
          { text: '数据评测', link: '/Kpaper/YRC-BENCH' }
        ]
      }
    ],

    socialLinks: [
      { icon: 'github', link: 'https://github.com/ZZULI-NLP' }
    ]
  }
})
