import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

// Register plugin once at module level
gsap.registerPlugin(ScrollTrigger)

/**
 * useScrollAnimation
 * Attaches a GSAP ScrollTrigger animation to a ref element.
 * Automatically cleans up on unmount.
 *
 * @param {Function} animationFactory - (el, gsap) => ScrollTrigger config or tween
 * @param {Array}    deps              - dependency array (re-runs animation on change)
 * @returns {React.RefObject}           attach to the trigger element
 *
 * Usage:
 *   const ref = useScrollAnimation((el) => {
 *     gsap.from(el.querySelectorAll('.item'), {
 *       y: 60, opacity: 0, stagger: 0.1,
 *       scrollTrigger: { trigger: el, start: 'top 80%' }
 *     })
 *   })
 *   <section ref={ref}>...</section>
 */
export function useScrollAnimation(animationFactory, deps = []) {
  const ref = useRef(null)
  const ctxRef = useRef(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return

    // Create a GSAP context for clean scoping & cleanup
    ctxRef.current = gsap.context(() => {
      animationFactory(el, gsap)
    }, el)

    return () => {
      ctxRef.current?.revert()
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps)

  return ref
}

/**
 * useFadeInUp
 * Convenience hook for the most common scroll animation: fade + slide up.
 *
 * @param {Object} options
 * @param {number} options.y        - start Y offset (default 60)
 * @param {number} options.duration - animation duration (default 0.8)
 * @param {number} options.stagger  - stagger between children (default 0.1)
 * @param {string} options.selector - child selector (default '.anim')
 * @param {string} options.start    - ScrollTrigger start (default 'top 85%')
 */
export function useFadeInUp({
  y = 60,
  duration = 0.8,
  stagger = 0.1,
  selector = '.anim',
  start = 'top 85%',
  once = true,
} = {}) {
  return useScrollAnimation((el, gsap) => {
    const targets = el.querySelectorAll(selector)
    if (!targets.length) return

    gsap.from(targets, {
      y,
      opacity: 0,
      duration,
      stagger,
      ease: 'power3.out',
      scrollTrigger: {
        trigger: el,
        start,
        once,
      },
    })
  })
}

/**
 * useCountUp
 * Animates a numeric value from 0 to target when scrolled into view.
 *
 * @param {number}  target     - final number value
 * @param {Object}  options
 * @param {number}  options.duration - animation duration (default 2)
 * @param {string}  options.start    - ScrollTrigger start (default 'top 80%')
 * @returns {{ ref, value }} - attach ref to container; value is the animated number
 */
export function useCountUp(target, { duration = 2, start = 'top 80%' } = {}) {
  const ref = useRef(null)
  const valueRef = useRef({ val: 0 })

  useEffect(() => {
    const el = ref.current
    if (!el) return

    const ctx = gsap.context(() => {
      gsap.to(valueRef.current, {
        val: target,
        duration,
        ease: 'power2.out',
        snap: { val: 1 },
        scrollTrigger: {
          trigger: el,
          start,
          once: true,
        },
        onUpdate() {
          if (el) {
            el.textContent = Math.round(valueRef.current.val).toLocaleString()
          }
        },
      })
    }, el)

    return () => ctx.revert()
  }, [target, duration, start])

  return ref
}
