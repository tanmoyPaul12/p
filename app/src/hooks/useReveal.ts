import { useEffect } from 'react'

/**
 * Fades [data-reveal] elements in as they enter the viewport. Anything already on screen is marked
 * visible *before* the hiding styles switch on, so nothing flashes. Also watches for dynamically
 * mounted [data-reveal] elements (e.g. expanded project archives or HMR updates).
 */
export function useReveal() {
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches || !('IntersectionObserver' in window)) return

    const io = new IntersectionObserver(
      entries => entries.forEach(e => {
        if (e.isIntersecting) {
          e.target.classList.add('is-in')
          io.unobserve(e.target)
        }
      }),
      { rootMargin: '0px 0px -5% 0px' },
    )

    const register = (root: ParentNode) => {
      const nodes: HTMLElement[] = []
      if (root instanceof HTMLElement && root.hasAttribute('data-reveal')) nodes.push(root)
      nodes.push(...root.querySelectorAll<HTMLElement>('[data-reveal]'))
      for (const el of nodes) {
        if (el.classList.contains('is-in')) continue
        if (el.getBoundingClientRect().top < window.innerHeight) {
          el.classList.add('is-in')
        } else {
          io.observe(el)
        }
      }
    }

    register(document)
    document.documentElement.classList.add('reveal-on')

    const mo = new MutationObserver(mutations => {
      for (const m of mutations) {
        for (const node of m.addedNodes) {
          if (node instanceof HTMLElement) register(node)
        }
      }
    })
    mo.observe(document.body, { childList: true, subtree: true })

    return () => {
      mo.disconnect()
      io.disconnect()
      document.documentElement.classList.remove('reveal-on')
    }
  }, [])
}
