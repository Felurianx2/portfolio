import { LangProvider } from './i18n/context'
import Nav from './components/Nav/Nav'
import Hero from './components/Hero/Hero'
import About from './components/About/About'
import Background from './components/Background/Background'
import Builds from './components/Builds/Builds'
import Writing from './components/Writing/Writing'
import Contact from './components/Contact/Contact'
import Footer from './components/Footer/Footer'

export default function App() {
  return (
    <LangProvider>
      <Nav />
      <main>
        <Hero />
        <About />
        <Background />
        <Builds />
        <Writing />
        <Contact />
      </main>
      <Footer />
    </LangProvider>
  )
}
