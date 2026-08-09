/** Small eyebrow label above each section heading. */
export default function Kicker({ children, tone = 'light', className = '', ...rest }) {
  return (
    <p
      className={`flex items-center gap-3 text-[0.7rem] font-bold uppercase tracking-[0.2em] ${
        tone === 'dark' ? 'text-band-a-accent' : 'text-amber-500'
      } ${className}`}
      {...rest}
    >
      <span aria-hidden className="h-px w-8 bg-current opacity-50" />
      {children}
    </p>
  )
}
