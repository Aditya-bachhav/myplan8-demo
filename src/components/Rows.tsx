import { ArrowUpRight } from 'lucide-react'
import { Link } from './Elements'

type RowProps = { title: string, copy: string, url: string, id?: string }

export function CapabilityRow({title, copy, url, id}: RowProps) {
  return <li className="directory-row" id={id} tabIndex={-1}>
    <h3><Link href={url}>{title}<ArrowUpRight aria-hidden="true" strokeWidth={1.6} /></Link></h3>
    <p>{copy}</p>
  </li>
}

export function Statistic({ value, label }: { value: string, label: string }) {
  return <div className="stat">
    <dt>{label}</dt>
    <dd>{value}</dd>
  </div>
}
