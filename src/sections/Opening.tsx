import { useState } from 'react'
import { ArrowDown, ArrowLeft, ArrowRight, Scan } from 'lucide-react'
import { Container, DemoButton, Photo } from '../components/Elements'
import { frameworks, photos } from '../content/site'
import { numberLabel } from '../utils/format'
import yono from '../assets/yono.webp'

function Documentary() {
  const [index, setIndex] = useState(0)
  function step(amount: number) {
    setIndex(i => (i + photos.length + amount) % photos.length)
  }
  const {file, alt, topic, location} = photos[index]
  return <figure className="documentary" aria-label="Industries in focus" aria-roledescription="carousel"
    onKeyDown={e => {
      if (e.key === 'ArrowLeft') step(-1)
      if (e.key === 'ArrowRight') step(1)
    }}>
    <Photo file={file} alt={alt} wide />
    <figcaption>
      <Container className="figure-inner">
        <div className="figure-info" aria-live="polite" aria-atomic="true">
          <Scan size={19} strokeWidth={1.6} aria-hidden="true" />
          <span className="sr">{index + 1} of {photos.length}. </span>
          <span className="subject">{topic}</span><span className="location">{location}</span>
        </div>
        <div className="controls">
          <div className="counter" aria-hidden="true">
            {numberLabel(index + 1)}
            <span className="rule"><span style={{width: (index + 1) * 100 / photos.length + '%'}} /></span>
            {numberLabel(photos.length)}
          </div>
          <button type="button" onClick={() => step(-1)} aria-label="Previous photograph">
            <ArrowLeft size={20} aria-hidden="true" />
          </button>
          <button type="button" onClick={() => step(1)} aria-label="Next photograph">
            <ArrowRight size={20} aria-hidden="true" />
          </button>
        </div>
      </Container>
    </figcaption>
  </figure>
}

function Credibility() {
  return <section aria-label="Deployment and alignment" className="proof-strip">
    <Container className="proof-inner">
      <div className="deployment">
        <h2 className="meta">Banking deployment</h2>
        <a href="#impact" aria-label="SBI YONO deployment at State Bank of India">
          <img src={yono} width="48" height="48" alt="YONO SBI" />
          <span>State Bank of India</span>
        </a>
      </div>
      <div className="alignment">
        <h2 className="meta">Framework alignment</h2>
        <ul>{frameworks.map(({name, id, logo, height}) => <li key={id}>
          <img className={'mark-' + id} src={logo} alt={name} width="480" height={height} />
        </li>)}</ul>
      </div>
    </Container>
  </section>
}

export function Opening() {
  return <>
    <section className="hero" aria-labelledby="headline">
      <Container className="grid hero-inner">
        <h1 id="headline">Climate intelligence <br /><span>for global finance.</span></h1>
        <div className="hero-copy">
          <p>Myplan8 helps banks and enterprises measure emissions and assess climate risk across transactions, loans and investments.</p>
          <div className="hero-actions">
            <DemoButton />
            <a className="explore" href="#solutions">Explore our solutions<ArrowDown size={18} strokeWidth={1.8} aria-hidden="true" /></a>
          </div>
        </div>
      </Container>
      <Documentary />
    </section>
    <Credibility />
  </>
}
