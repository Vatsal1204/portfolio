import Nav from './components/Nav'
import Hero from './components/Hero'
import Bio from './components/Bio'
import Skills from './components/Skills'
import Projects from './components/Projects'
import Dashboards from './components/Dashboards'
import Achievements from './components/Achievements'
import Contact from './components/Contact'
import Footer from './components/Footer'
import CursorGlow from './components/CursorGlow'
import ScrollProgress from './components/ScrollProgress'
import AmbientBlobs from './components/AmbientBlobs'

export default function App() {
  return (
    <>
      <ScrollProgress />
      <AmbientBlobs />
      <CursorGlow />
      <div className="relative z-10">
        <Nav />
        <Hero />
        <Bio />
        <Skills />
        <Projects />
        <Dashboards />
        <Achievements />
        <Contact />
        <Footer />
      </div>
    </>
  )
}
