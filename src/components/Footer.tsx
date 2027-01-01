import { Container, DemoButton, Link, Logo, Title } from './Elements'
import { links, menus } from '../content/site'

export function Contact() {
  return <section id="contact" className="section contact" aria-labelledby="contact-title">
    <Container className="grid">
      <Title id="contact-title">Bring climate data into<br /> your next decision.</Title>
      <div>
        <p>See how a portfolio review or an emissions report would work with your data.</p>
        <DemoButton light />
        <p className="destination">Opens the official site at myplan8.earth</p>
      </div>
    </Container>
  </section>
}

export function Footer() {
  return <footer className="footer">
    <Container>
      <div className="footer-inner">
        <div className="identity">
          <Logo />
          <p>Climate intelligence for financial institutions and enterprises.</p>
          <a href={links.email}>info@myplan8.earth</a>
        </div>
        {menus.map(menu => <div key={menu.title} className="footer-group">
          <h2>{menu.title}</h2>
          <ul>{menu.items.map(([label, href]) => <li key={label}>
            <Link href={href}>{label}</Link>
          </li>)}</ul>
        </div>)}
      </div>
      <div className="legal">
        <p>Independent redesign concept by <strong>Arceaus</strong>. Unaffiliated with Myplan8®.</p>
        <div><Link href={links.privacy}>Privacy policy</Link>
          <Link href={links.terms}>Terms of use</Link></div>
      </div>
    </Container>
  </footer>
}
