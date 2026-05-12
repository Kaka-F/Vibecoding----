/** 项目条目数据类型（tdd.md：TS 文件管理数据） */
export interface ProjectItem {
  id: string
  name: string
  /** 截图路径，可放 public 或外链 */
  image: string
  description: string
  stack: string[]
  link: string
}

/** 项目列表，后续在此数组中增删改 */
export const projects: ProjectItem[] = [
  {
    id: 'sample-1',
    name: '个人作品集站点',
    image: '/vite.svg',
    description: '基于 React + Vite + Tailwind 的响应式作品集，含动效与浅冷色主题。',
    stack: ['React', 'TypeScript', 'Vite', 'Tailwind CSS'],
    link: 'https://github.com',
  },
  {
    id: 'sample-2',
    name: '数据看板 Demo',
    image: '/vite.svg',
    description: '示例占位：可替换为真实截图与项目说明，展示业务指标与图表交互。',
    stack: ['React', 'ECharts', 'REST'],
    link: 'https://github.com',
  },
  {
    id: 'sample-3',
    name: 'CLI 小工具',
    image: '/vite.svg',
    description: '示例占位：命令行工具或自动化脚本类项目，突出 Node 与工程化能力。',
    stack: ['Node.js', 'TypeScript'],
    link: 'https://github.com',
  },
]
