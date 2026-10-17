const base =
  'group inline-flex items-center justify-center gap-2 rounded-full font-sans text-sm font-medium tracking-[0.01em] ' +
  'select-none whitespace-nowrap transition-[transform,background-color,border-color,color] duration-200 ' +
  'ease-[cubic-bezier(0.23,1,0.32,1)] active:scale-[0.97] active:duration-100'

const variants = {
  primary:
    'h-12 px-6 bg-navy text-white ring-1 ring-navy-light/90 ' +
    'shadow-[inset_0_1px_0_rgb(255_255_255/0.1),0_10px_30px_-10px_rgb(7_26_51/0.9)] hover:bg-navy-light',
  ghost: 'h-12 px-6 text-white/80 border border-white/15 hover:border-white/40 hover:text-white',
  light: 'h-12 px-6 bg-white text-coal hover:bg-white/85',
  small: 'h-9 px-4 text-[0.8rem] border border-white/15 text-white/90 hover:border-olive hover:text-white',
}

export default function Button({ variant = 'primary', arrow = false, className = '', children, ...rest }) {
  return (
    <a className={`${base} ${variants[variant]} ${className}`} {...rest}>
      {children}
      {arrow && (
        <svg
          viewBox="0 0 16 16"
          className="size-3.5 transition-transform duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] group-hover:translate-x-0.5"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.4"
          aria-hidden
        >
          <path d="M3 8h10M9 4l4 4-4 4" />
        </svg>
      )}
    </a>
  )
}
