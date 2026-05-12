import { About } from './components/About'
import { Contact } from './components/Contact'
import { Footer } from './components/Footer'
import { Header } from './components/Header'
import { Hero } from './components/Hero'
import { Projects } from './components/Projects'

/** 单页布局：浅冷色渐变由 body/index.css 铺底，此处仅保证内容区可读 */
function App() {
  return (
    <div className="min-h-screen text-slate-800">
      <Header />
      <main>
        <Hero />
        <About />
        <Projects />
        <Contact />
      </main>
      <Footer />
    </div>
  )
}

export default App
