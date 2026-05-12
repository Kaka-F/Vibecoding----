import { motion } from 'framer-motion'

/** 联系方式：邮箱、GitHub、社交链接（占位，请替换为真实地址） */
export function Contact() {
  const items: {
    label: string
    href: string
    text: string
    external?: boolean
  }[] = [
    {
      label: '邮箱',
      href: 'mailto:you@example.com',
      text: 'you@example.com',
    },
    {
      label: 'GitHub',
      href: 'https://github.com',
      text: 'github.com/yourname',
      external: true,
    },
    {
      label: 'LinkedIn',
      href: 'https://www.linkedin.com',
      text: 'LinkedIn 主页',
      external: true,
    },
  ]

  return (
    <section id="contact" className="mx-auto max-w-5xl px-4 py-20 sm:px-6">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-80px' }}
        transition={{ duration: 0.5 }}
        className="rounded-2xl border border-sky-200/90 bg-gradient-to-br from-white via-sky-50/70 to-cyan-50/90 p-8 shadow-lg shadow-sky-900/10 sm:p-10"
      >
        <h2 className="text-3xl font-semibold text-slate-900">
          联系我{' '}
          <span className="bg-gradient-to-r from-sky-600 to-cyan-600 bg-clip-text text-transparent">
            Contact
          </span>
        </h2>
        <p className="mt-3 max-w-2xl text-slate-600">
          欢迎通过以下方式联系。请将链接替换为你的真实邮箱与社交主页。
        </p>
        <ul className="mt-8 space-y-4">
          {items.map((item) => (
            <li key={item.label}>
              <span className="text-sm text-slate-500">{item.label}</span>
              <div>
                <a
                  href={item.href}
                  {...(item.external
                    ? { target: '_blank', rel: 'noreferrer noopener' as const }
                    : {})}
                  className="text-lg text-slate-800 underline-offset-4 transition hover:text-sky-700 hover:underline"
                >
                  {item.text}
                </a>
              </div>
            </li>
          ))}
        </ul>
      </motion.div>
    </section>
  )
}
