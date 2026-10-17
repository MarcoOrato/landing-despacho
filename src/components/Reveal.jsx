import { motion } from 'motion/react'

export const EASE = [0.22, 1, 0.36, 1]

/**
 * Fade + lift + de-blur. Plays once when scrolled into view,
 * or on mount when `immediate` is set (hero).
 */
export default function Reveal({ as = 'div', delay = 0, immediate = false, y = 12, className, children, ...rest }) {
  const Comp = motion[as]
  const hidden = { opacity: 0, transform: `translateY(${y}px)`, filter: 'blur(4px)' }
  const shown = { opacity: 1, transform: 'translateY(0px)', filter: 'blur(0px)' }
  const trigger = immediate
    ? { animate: shown }
    : { whileInView: shown, viewport: { once: true, margin: '0px 0px -10% 0px' } }

  return (
    <Comp initial={hidden} {...trigger} transition={{ duration: 0.7, ease: EASE, delay }} className={className} {...rest}>
      {children}
    </Comp>
  )
}
