import { motion } from 'framer-motion'
import type { ProjectItem } from '../data/projects'

interface ProjectCardProps {
  project: ProjectItem
  /** 用于错开入场动画 */
  index: number
}

/** 单个项目卡片：截图、标题、描述、技术栈标签 */
export function ProjectCard({ project, index }: ProjectCardProps) {
  return (
    <motion.li
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.45, delay: index * 0.06 }}
      className="group flex flex-col overflow-hidden rounded-2xl border border-sky-200/80 bg-white/85 shadow-lg shadow-sky-900/10 backdrop-blur-sm"
    >
      <div className="aspect-video overflow-hidden bg-gradient-to-br from-slate-100 to-sky-50">
        <img
          src={project.image}
          alt={`${project.name} 截图`}
          loading="lazy"
          decoding="async"
          className="h-full w-full object-cover transition duration-500 group-hover:scale-[1.02]"
        />
      </div>
      <div className="flex flex-1 flex-col gap-3 p-5">
        <h3 className="text-xl font-semibold text-slate-900">{project.name}</h3>
        <p className="text-sm leading-relaxed text-slate-600">{project.description}</p>
        <ul className="flex flex-wrap gap-2" aria-label="技术栈">
          {project.stack.map((tech) => (
            <li key={tech}>
              <span className="inline-block rounded-md bg-sky-100/90 px-2 py-0.5 text-xs font-medium text-sky-800">
                {tech}
              </span>
            </li>
          ))}
        </ul>
        <a
          href={project.link}
          target="_blank"
          rel="noreferrer noopener"
          className="mt-auto inline-flex w-fit text-sm font-medium text-sky-700 underline-offset-4 transition hover:text-indigo-700 hover:underline"
        >
          访问项目 →
        </a>
      </div>
    </motion.li>
  )
}
