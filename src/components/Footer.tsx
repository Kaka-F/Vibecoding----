/** 页脚版权与次要链接 */
export function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="border-t border-sky-200/70 py-10 text-center text-sm text-slate-500">
      <p>© {year} 你的名字 · 使用 React + Vite + Tailwind 构建</p>
    </footer>
  )
}
