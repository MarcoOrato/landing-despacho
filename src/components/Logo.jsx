// Brand flower traced from the official mark (1024px artboard coordinates).
export const FLOWER_PATHS = [
  // top petal
  'M512 292 C488 314 443 356 443 406 C443 452 482 490 512 519 C542 490 581 452 581 406 C581 356 536 314 512 292 Z',
  // left petal
  'M283 520 C318 481 352 455 392 455 C440 455 475 490 506 521 C475 552 440 587 392 587 C352 587 318 560 283 520 Z',
  // right petal
  'M741 520 C706 481 672 455 632 455 C584 455 549 490 518 521 C549 552 584 587 632 587 C672 587 706 560 741 520 Z',
  // bottom split petal
  'M512 524 C482 553 437 602 437 652 C437 674 439 694 441 710 C478 698 504 678 508 640 L511 583 L513 583 L516 640 C520 678 546 698 583 710 C585 694 587 674 587 652 C587 602 542 553 512 524 Z',
]

export function Isotype({ className = '', title }) {
  return (
    <svg
      viewBox="277 266 470 470"
      className={className}
      fill="currentColor"
      role={title ? 'img' : undefined}
      aria-label={title}
      aria-hidden={title ? undefined : true}
    >
      {FLOWER_PATHS.map((d) => (
        <path key={d} d={d} />
      ))}
    </svg>
  )
}

export function Chip({ className = '' }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.1" aria-hidden>
      <rect x="7.5" y="7.5" width="9" height="9" rx="1.2" />
      <path d="M10 7.5V4M14 7.5V4M7.5 12H4M16.5 12H20M10 16.5V20M14 16.5V20" />
      <circle cx="10" cy="3.2" r="0.9" />
      <circle cx="14" cy="3.2" r="0.9" />
      <circle cx="3.2" cy="12" r="0.9" />
      <circle cx="20.8" cy="12" r="0.9" />
      <circle cx="10" cy="20.8" r="0.9" />
      <circle cx="14" cy="20.8" r="0.9" />
    </svg>
  )
}

/** Horizontal lockup for nav / footer. */
export function LogoInline({ className = '' }) {
  return (
    <span className={`inline-flex items-center gap-3 ${className}`} aria-label="Orato y Asociados">
      <Isotype className="size-7 shrink-0" />
      <span className="flex flex-col leading-none">
        <span className="font-serif text-[1.55rem] font-medium tracking-[-0.01em]">orato</span>
        <span className="mt-1 font-sans text-[0.55rem] font-medium tracking-[0.32em] opacity-60">Y ASOCIADOS</span>
      </span>
    </span>
  )
}
