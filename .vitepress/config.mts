import { defineConfig } from 'vitepress'

// https://vitepress.dev/reference/site-config
export default defineConfig({
  base:"/MyLearningBlog",
  title: "我的学习笔记",
  description: "学习经历",
  themeConfig: {
    // https://vitepress.dev/reference/default-theme-config
    nav: [
      { text: '首页', link: '/' },
      { text: '我的笔记', link: '/notes' },
      { text: '其余网址', link: '/' }
    ],
    sidebar:{
      '/notes/':[
        {
        text: '科研论文学习笔记',
        collapsed: true,
        items: [
          { text: 'LARA-MAPE', link: '/notes/Paper/LARA-MAPE' },
          { text: 'YRC-BENCH', link: '/notes/Paper/YRC-BENCH' }
        ]
      },
      {
        text: 'Agent开发学习笔记',
        collapsed: true,
        items: [
          { text: '认识智能体', link: '/notes/Agent/a1' },
          { text: '工具与执行', link: '/notes/Agent/a2' },
          { text: '上下文理解构造', link: '/notes/Agent/a2' },
          { text: '知识与记忆', link: '/notes/Agent/a2' },
          { text: '多智能体', link: '/notes/Agent/a2' },
        ]
      },
      {
        text: 'ACL论文阅读学习笔记',
        collapsed: true,
        items: [

          { text: '自动后编辑', link: '/notes/ACL/APE' },
          { text: '多智能体', link: '/notes/ACL/RAG' },
          { text: 'RAG', link: '/notes/ACL/MultiAgent' },
          
        ]
      },
      
      {
        text: '课题组代码学习笔记',
        collapsed: true,
        items: [
          { text: '刘伟', link: '/notes/Student/LW' },
          { text: '李奥博', link: '/notes/Student/LAB' },
   
        ]
      },
      {
        text:'全栈建站指南',
        collapsed: true,
        items:[
          {
              text: '🌱 基础篇: 入门与设计',
              collapsed: true, // 设成 true 默认折叠，点箭头展开
              items: [
                { text: '1. VitePress 简介', link: '/fullstack/intro' }
              ]
            },
             {
              text: '🌱 部署篇: 上线与运维',
              collapsed: true, // 设成 true 默认折叠，点箭头展开
              items: [
                { text: '1. Github Page 部署', link: '/notes/fullstack/deploy' },
                { text: '2. SSH 网络连接问题', link: '/notes/fullstack/connection' }
              ]
            },

        ]
      },
      {
        text: '常识',
        collapsed: true,
        items: [
          { text: 'npm install', link: '/notes/Other/node' },
        ]
      },
    ],
    },
    socialLinks: [
      { icon: 'github', link: 'https://github.com/ZZULI-NLP' }
    ]
  }
})
