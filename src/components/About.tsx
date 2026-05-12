import { motion } from 'framer-motion'
import { skills } from '../data/skills'

/** 关于我：介绍 + 技能列表 */
export function About() {
  return (
    <section
      id="about"
      className="mx-auto max-w-5xl px-4 py-20 sm:px-6"
    >
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-80px' }}
        transition={{ duration: 0.5 }}
        className="space-y-8"
      >
        <h2 className="text-3xl font-semibold text-slate-900">
          关于我{' '}
          <span className="bg-gradient-to-r from-sky-600 to-cyan-600 bg-clip-text text-transparent">
            About
          </span>
        </h2>
        <p className="max-w-3xl text-lg leading-relaxed text-slate-600">
          黄岛老吃家/INFP/双相情感相声/小一守护者。
        </p>
        <div>
          <h3 className="mb-4 text-sm font-medium uppercase tracking-wider text-slate-500">
            技能
          </h3>
          <ul className="flex flex-wrap gap-2">
            {skills.map((skill) => (
              <li
                key={skill}
                className="rounded-full border border-sky-200/90 bg-white/80 px-4 py-1.5 text-sm text-slate-700 shadow-sm shadow-sky-900/5 backdrop-blur-sm"
              >
                {skill}
              </li>
            ))}
          </ul>
        </div>
      </motion.div>
    </section>
  )
}
