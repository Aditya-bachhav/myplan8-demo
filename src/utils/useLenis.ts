import { useEffect } from 'react'
import Lenis from 'lenis'
import 'lenis/dist/lenis.css'

export function useLenis() {
  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)')
    let scroll: Lenis | undefined

    function update() {
      scroll?.destroy()
      scroll = undefined
      if (reduced.matches) return
      scroll = new Lenis({
        autoRaf: true,
        lerp: 0.14,
        anchors: { duration: 0.78 },
        smoothWheel: true,
        syncTouch: false,
        smoothKeyboard: false,
        stopInertiaOnNavigate: true,
      })
    }
    update()
    reduced.addEventListener('change', update)
    return () => {
      reduced.removeEventListener('change', update)
      scroll?.destroy()
    }
  }, [])
}
