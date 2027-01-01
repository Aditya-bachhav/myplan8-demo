import { Container, Label, Link, Photo, TextLink, Title } from '../components/Elements'
import { CapabilityRow, Statistic } from '../components/Rows'
import { audiences, links, requirements, stats } from '../content/site'

export function Industries() {
  return <section className="section" id="solutions" aria-labelledby="solutions-title">
    <Container>
      <Label>Solutions</Label>
      <Title id="solutions-title">How institutions use <br />climate data.</Title>
      <div className="grid solutions-inner">
        <Photo file="london" alt="Intersecting glass and steel office façades in London’s Canary Wharf financial district." />
        <ul className="directory audiences">
          {audiences.map(audience => <CapabilityRow key={audience.id} {...audience} />)}
        </ul>
      </div>
    </Container>
  </section>
}

export function Impact() {
  return <section className="impact section" id="impact" aria-labelledby="impact-title">
    <Container>
      <div className="grid">
        <Label>In practice</Label>
        <Title id="impact-title">Green Score in <br />SBI YONO.</Title>
        <div className="narrative">
          <p>A customer pays a bill on their phone. How much carbon did they save by skipping the trip to a branch?</p>
          <p>State Bank of India introduced Myplan8’s Green Score in its YONO app. Customers can now see their personal score and the estimated emissions they avoided by banking digitally.</p>
          <TextLink href={links.yono}>Read the launch announcement</TextLink>
        </div>
      </div>
      <div className="results">
        <p>First three months <br /><span>Figures reported by <Link href={links.linkedin}>Myplan8</Link></span></p>
        <dl>{stats.map(stat => <Statistic {...stat} key={stat.label} />)}</dl>
      </div>
    </Container>
  </section>
}

export function Trust() {
  return <section id="trust" className="section" aria-labelledby="trust-title">
    <Container className="grid trust-inner">
      <div>
        <Label>Technology and trust</Label>
        <Title id="trust-title">How Myplan8 fits into your systems.</Title>
      </div>
      <div className="requirements">
        {requirements.map(({title, copy}) => <div key={title} id={title === 'Calculation methods' ? 'methodology' : undefined}>
          <h3>{title}</h3>
          <p>{copy}</p>
        </div>)}
        <div>
          <h3>Regulatory engagement</h3>
          <p>Myplan8 <Link href={links.linkedin}>reports discussions</Link> with the Reserve Bank of India on climate risk, mitigation planning and sustainable finance. This engagement does not imply regulatory approval or endorsement.</p>
        </div>
      </div>
    </Container>
  </section>
}
