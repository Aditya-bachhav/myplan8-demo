import { useEffect, useRef, useState } from 'react'
import type { KeyboardEvent, PointerEvent } from 'react'
import { ArrowRight, ArrowUpRight, ChevronDown, Menu, X } from 'lucide-react'
import { megaMenus } from '../content/navigation'
import { Container, DemoButton, Link, Logo } from './Elements'

function MenuPanel({ index, active, close }: {index: number, active: boolean, close: () => void}) {
  const { title, intro, primary, groups, feature } = megaMenus[index]
  const PrimaryArrow = primary[1].startsWith('#') ? ArrowRight : ArrowUpRight
  return <div className="mega" id={'list-' + index} hidden={!active} data-lenis-prevent>
    <Container className="mega-inner">
      <div className="mega-intro">
        <p>{intro}</p>
        <Link href={primary[1]} onClick={close}>{primary[0]}<PrimaryArrow aria-hidden="true" size={17} /></Link>
      </div>
      {groups.map(group => <div className="mega-group" key={group.title}>
        <p className="meta">{group.title}</p>
        <ul aria-label={title + ' · ' + group.title}>
          {group.items.map(([name,url]) => <li key={url}>
            <Link href={url} onClick={close}>{name}
              {url.startsWith('https') && <ArrowUpRight size={15} aria-hidden="true" />}
            </Link>
          </li>)}
        </ul>
      </div>)}
      <Link href={feature.url} className="mega-story" onClick={close}>
        {active && <img src={'/images/' + feature.file + '.webp'} width="480" height="225" alt="" />}
        <span className="meta">{feature.label}</span>
        <span>{feature.title}</span>
      </Link>
    </Container>
  </div>
}

export function Navigation() {
  const [mobile, setMobile] = useState(false)
  const [open, setOpen] = useState<number | null>(null)
  const header = useRef<HTMLElement>(null)
  const toggle = useRef<HTMLButtonElement>(null)
  const timer = useRef<number | undefined>(undefined)
  const byHover = useRef(false)
  const triggers = useRef<(HTMLButtonElement | null)[]>([])

  function cancelTimer() { window.clearTimeout(timer.current) }
  function close() {
    cancelTimer()
    byHover.current = false
    setOpen(null)
    setMobile(false)
  }

  useEffect(() => {
    function outside(event: Event) {
      if (!header.current?.contains(event.target as Node)) close()
    }
    const breakpoint = matchMedia('(max-width: 920px)')
    breakpoint.addEventListener('change', close)
    document.addEventListener('pointerdown', outside)
    document.addEventListener('focusin', outside)
    return () => {
      cancelTimer()
      breakpoint.removeEventListener('change', close)
      document.removeEventListener('pointerdown', outside)
      document.removeEventListener('focusin', outside)
    }
  }, [])

  function hoverMenu(event: PointerEvent, index: number) {
    if (event.pointerType !== 'mouse' || mobile) return
    cancelTimer()
    if (open === index) return
    timer.current = window.setTimeout(() => {
      byHover.current = true
      setOpen(index)
    }, open === null ? 130 : 75)
  }

  function clickMenu(index: number) {
    cancelTimer()
    setOpen(open === index && !byHover.current ? null : index)
    byHover.current = false
  }

  function handleKey(event: KeyboardEvent<HTMLElement>) {
    if (event.key !== 'Escape') return
    cancelTimer()
    if (open !== null) {
      triggers.current[open]?.focus()
      setOpen(null)
    } else if (mobile) {
      toggle.current?.focus()
      close()
    }
  }

  return <header className="header" ref={header} onKeyDown={handleKey}>
    <Container className="header-inner">
      <Logo onClick={close} />
      <button ref={toggle} type="button" aria-controls="primary-navigation"
        aria-label={mobile ? 'Close menu' : 'Open menu'} aria-expanded={mobile}
        className="menu-toggle" onClick={() => { setMobile(!mobile); setOpen(null) }}>
        {mobile ? <X /> : <Menu />}
      </button>
      <nav aria-label="Main" id="primary-navigation" className={mobile ? 'nav expanded' : 'nav'}
        data-lenis-prevent={mobile || undefined} onPointerEnter={cancelTimer}
        onPointerLeave={e => {
          if (mobile || e.pointerType !== 'mouse') return
          cancelTimer()
          timer.current = window.setTimeout(() => setOpen(null), 180)
        }}>
        {megaMenus.map(({title}, i) => <div className="nav-item" key={title}
          onBlur={e => {
            if (mobile && e.relatedTarget?.closest('.nav-trigger') && !e.relatedTarget.matches(':focus-visible')) return
            if (e.relatedTarget && !e.currentTarget.contains(e.relatedTarget) && open === i) setOpen(null)
          }}>
          <button type="button" className="nav-trigger" aria-expanded={open === i}
            ref={el => { triggers.current[i] = el }} onPointerEnter={e => hoverMenu(e,i)} onPointerLeave={cancelTimer}
            aria-controls={'list-' + i} onClick={() => clickMenu(i)}
            onKeyDown={e => {
              if (e.key !== 'ArrowDown') return
              e.preventDefault()
              cancelTimer()
              byHover.current = false
              setOpen(i)
              requestAnimationFrame(() => document.querySelector<HTMLElement>('#list-' + i + ' a')?.focus())
            }}>
            {title}<ChevronDown aria-hidden="true" size={15} />
          </button>
          <MenuPanel index={i} active={open === i} close={close} />
        </div>)}
      </nav>
      <div className="nav-demo" onClick={close}><DemoButton /></div>
    </Container>
  </header>
}
