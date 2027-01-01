import { Navigation } from './components/MegaMenu'
import { useLenis } from './utils/useLenis'
import { Opening } from './sections/Opening'
import { Capabilities, Technology } from './sections/Platform'
import { Industries, Impact, Trust } from './sections/Institutions'
import { Contact, Footer } from './components/Footer'
import './styles/base.css'
import './styles/opening.css'
import './styles/sections.css'
import './styles/responsive.css'
import './styles/menu.css'

export function App() {
  useLenis()
  return <div id="top">
    <a href="#main" className="skip">Skip to content</a>
    <Navigation />
    <main id="main">
      <Opening />
      <Capabilities />
      <Technology />
      <Industries />
      <Impact />
      <Trust />
      <Contact />
    </main>
    <Footer />
  </div>
}
