import { motion } from 'framer-motion'
import { projects } from '../data/projects'
import { ProjectCard } from './ProjectCard'

/**
 * 项目展示区：从 data/projects 读取列表，
 * 每张卡片由 ProjectCard 渲染（截图、标题、描述、技术栈）。
 */
export function Projects() {
  return (
    <section id="projects" className="mx-auto max-w-5xl px-4 py-20 sm:px-6">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-80px' }}
        transition={{ duration: 0.5 }}
        className="mb-12"
      >
        <h2 className="text-3xl font-semibold text-slate-900">
          项目{' '}
          <span className="bg-gradient-to-r from-cyan-600 to-indigo-600 bg-clip-text text-transparent">
            Projects
          </span>
        </h2>
        <p className="mt-3 max-w-2xl text-slate-600">
          每个项目包含截图、标题、简介与技术栈标签；可点击链接跳转仓库或线上地址。
        </p>
      </motion.div>

      <ul className="grid list-none gap-8 p-0 sm:grid-cols-2">
        {projects.map((project, index) => (
          <ProjectCard key={project.id} project={project} index={index} />
        ))}
      </ul>
    </section>
  )
}
