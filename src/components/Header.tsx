import { motion } from 'framer-motion'

/** 站点主导航，锚点跳转各区块 */
export function Header() {
  const links = [
    { href: '#hero', label: '首页' },
    { href: '#about', label: '关于' },
    { href: '#projects', label: '项目' },
    { href: '#contact', label: '联系' },
  ]

  return (
    <motion.header
      initial={{ opacity: 0, y: -12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45 }}
      className="sticky top-0 z-50 border-b border-sky-200/60 bg-white/75 backdrop-blur-md"
    >
      <div className="mx-auto flex max-w-5xl items-center justify-between px-4 py-4 sm:px-6">
        <a
          href="#hero"
          className="bg-gradient-to-r from-sky-600 via-cyan-600 to-indigo-600 bg-clip-text text-lg font-semibold text-transparent"
        >
          Portfolio
        </a>
        <nav className="flex gap-4 text-sm text-slate-600 sm:gap-6">
          {links.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="transition-colors hover:text-slate-900"
            >
              {item.label}
            </a>
          ))}
        </nav>
      </div>
    </motion.header>
  )
}
