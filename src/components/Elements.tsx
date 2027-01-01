import type { PropsWithChildren, ComponentPropsWithoutRef } from 'react'
import { ArrowUpRight } from 'lucide-react'
import { links } from '../content/site'
import { imageSet } from '../utils/format'
import logo from '../assets/logo.svg'

export function Container({ children, className = '' }: PropsWithChildren<{ className?: string }>) {
  return <div className={'wrap ' + className}>{children}</div>
}

export function Title({ children, id }: PropsWithChildren<{ id?: string }>) {
  return <h2 className="title" id={id}>{children}</h2>
}

export function Label({ children }: PropsWithChildren) {
  return <p className="label">{children}</p>
}

export function Logo({ onClick }: { onClick?: () => void }) {
  return <a href="#top" className="brand" aria-label="Myplan8 home" onClick={onClick}>
    <img src={logo} alt="Myplan8" width="148" height="43" />
  </a>
}

export function Link({ href, children, ...rest }: ComponentPropsWithoutRef<'a'>) {
  const external = href?.startsWith('https://')
  return <a {...rest} href={href} target={external ? '_blank' : undefined}
    rel={external ? 'noopener noreferrer' : undefined}>
    {children}
    {external && <span className="sr"> (opens in a new tab)</span>}
  </a>
}

export function DemoButton({ light = false }: { light?: boolean }) {
  return <Link className={'button' + (light ? ' button-light' : '')} href={links.demo}
    title="Open the official booking page at myplan8.earth">
    Request a demo<span className="sr"> on myplan8.earth</span>
    <ArrowUpRight aria-hidden="true" size={19} strokeWidth={1.8} />
  </Link>
}

export function TextLink({ href, children }: PropsWithChildren<{ href: string }>) {
  return <Link href={href} className="text-link">{children}
    <ArrowUpRight size={19} strokeWidth={1.7} aria-hidden="true" />
  </Link>
}

export function Photo({ file, alt, wide = false }: { file: string, alt: string, wide?: boolean }) {
  return <picture className={'photo photo-' + file}>
    {wide && <source media="(max-width: 760px)" type="image/webp"
      srcSet={imageSet(file + '-small', [640, 960, 1280])} sizes="100vw" />}
    <img alt={alt} width={1200} height={wide ? 533 : 1463}
      src={'/images/' + file + '-1200.webp'}
      srcSet={imageSet(file, wide ? [1200, 1600, 2000, 2560] : [480, 800, 1200])}
      sizes={wide ? '100vw' : '(max-width: 760px) 100vw, (min-width: 1620px) 580px, 36vw'}
      loading={wide ? 'eager' : 'lazy'} fetchPriority={wide ? 'high' : 'auto'} />
  </picture>
}
