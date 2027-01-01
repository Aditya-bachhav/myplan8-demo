import { useState } from 'react'
import { Container, Label, TextLink, Title } from '../components/Elements'
import { CapabilityRow } from '../components/Rows'
import { capabilities, entries, links } from '../content/site'
import { formatTonnes } from '../utils/format'

export function Capabilities() {
  return <Container>
    <section className="section grid challenge" aria-labelledby="challenge-title">
      <Label>The challenge</Label>
      <Title id="challenge-title">What’s the footprint of a loan?</Title>
      <div className="narrative">
        <p>A loan file records the cost of a new factory. Its energy use, fuel purchases and supply chain emissions often sit in separate systems.</p>
        <p>Myplan8 connects those records so a lender can assess the emissions behind a loan and see how it changes the risk across a portfolio.</p>
      </div>
    </section>
    <section id="capabilities" className="section capabilities" aria-labelledby="capability-title">
      <Label>Our capabilities</Label>
      <Title id="capability-title">Climate analysis for <br />financial decisions.</Title>
      <ul className="directory">
        {capabilities.map(row => <CapabilityRow key={row.title} {...row} />)}
      </ul>
    </section>
  </Container>
}

function Ledger() {
  const [scope, setScope] = useState(0)
  const rows = entries.filter(row => !scope || scope === row.scope)
  const total = rows.reduce((sum, row) => sum + row.value, 0)
  return <figure id="ledger" className="ledger" aria-labelledby="ledger-title">
    <div className="ledger-head">
      <h3 id="ledger-title">Emissions ledger</h3>
      <span className="meta">Sample data</span>
    </div>
    <div className="filters" role="group" aria-label="Filter emissions by scope">
      {['All scopes', 'Scope 1', 'Scope 2', 'Scope 3'].map((name, i) =>
        <button key={name} type="button" onClick={() => setScope(i)} aria-pressed={i === scope}>
          {name}
        </button>)}
    </div>
    <div className="table-region">
      <table>
        <caption className="sr">Illustrative ledger, in tonnes of carbon dioxide equivalent</caption>
        <thead><tr><th scope="col">Activity</th><th scope="col">Scope</th>
          <th scope="col" className="source">Source</th><th scope="col">tCO₂e</th></tr></thead>
        <tbody>{rows.map(row => <tr key={row.activity}>
          <th scope="row">{row.activity}<span className="record-inline">{row.record}</span></th><td>{row.scope}</td>
          <td className="source">{row.record}</td><td>{formatTonnes(row.value)}</td>
        </tr>)}</tbody>
      </table>
    </div>
    <div className="ledger-total" aria-live="polite" aria-atomic="true">
      <span>{scope ? 'Scope ' + scope : 'All scopes'} total</span>
      <strong>{formatTonnes(total)} <span>tCO₂e</span></strong>
    </div>
    <figcaption>Source · <TextLink href={links.accounting}>Myplan8’s sample ledger</TextLink></figcaption>
  </figure>
}

export function Technology() {
  return <section id="technology" className="section technology" aria-labelledby="technology-title">
    <Container className="grid">
      <div className="technology-copy">
        <Label>The platform</Label>
        <Title id="technology-title">From an invoice to an emissions report.</Title>
        <p>Carbon iQ uses APIs to read transaction and activity data from your existing systems. Each emissions estimate links back to a record, such as a fuel invoice or electricity bill.</p>
        <TextLink href={links.carbon}>Explore Carbon iQ</TextLink>
      </div>
      <Ledger />
    </Container>
  </section>
}
