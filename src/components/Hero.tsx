import { motion } from 'framer-motion'

/** 首页大标题 + 简介 + 头像区域 */
export function Hero() {
  return (
    <section
      id="hero"
      className="mx-auto flex max-w-5xl flex-col items-center gap-10 px-4 py-24 text-center sm:flex-row sm:items-center sm:justify-between sm:px-6 sm:text-left"
    >
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-80px' }}
        transition={{ duration: 0.55 }}
        className="max-w-xl space-y-6"
      >
        <p className="text-sm uppercase tracking-[0.2em] text-sky-700/70">
          个人作品集
        </p>
        <h1 className="text-4xl font-bold leading-tight text-slate-900 sm:text-5xl">
          你好，我是{' '}
          <span className="bg-gradient-to-r from-sky-600 via-cyan-600 to-indigo-600 bg-clip-text text-transparent">
            叶茂
          </span>
        </h1>
        <p className="text-lg text-slate-600">
          这里写一句简短介绍：我是美神。
        </p>
        <a
          href="#projects"
          className="inline-flex rounded-full bg-gradient-to-r from-sky-500 to-cyan-600 px-6 py-3 text-sm font-medium text-white shadow-lg shadow-sky-500/25 transition hover:opacity-95"
        >
          查看项目
        </a>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, scale: 0.94 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true, margin: '-80px' }}
        transition={{ duration: 0.5, delay: 0.1 }}
        className="flex shrink-0 justify-center"
      >
        {/*
          光环放在无 layout 动画的内层 div，避免父级 transform 与动画层叠异常；
          实际旋转/呼吸由 index.css 中 @keyframes 控制（比同节点 Framer rotate+opacity 更稳）。
        */}
        <div className="relative flex h-52 w-52 items-center justify-center sm:h-60 sm:w-60">
          <div
            aria-hidden
            className="avatar-halo-outer pointer-events-none absolute inset-0 rounded-full blur-xl"
          />
          <div
            aria-hidden
            className="avatar-halo-inner pointer-events-none absolute inset-2 rounded-full blur-md"
          />
          <img
            src="/avatar.jpg"
            alt="头像"
            width={208}
            height={208}
            loading="lazy"
            decoding="async"
            className="relative z-10 h-44 w-44 rounded-full border-2 border-white object-cover shadow-md shadow-sky-900/15 ring-2 ring-sky-100/90 sm:h-52 sm:w-52"
          />
        </div>
      </motion.div>
    </section>
  )
}
