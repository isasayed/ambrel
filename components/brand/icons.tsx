// Hand-drawn style line flowers for the marquee (PRD §9.2). Use currentColor.
export function FlowerIcon({ variant = 0, className }: { variant?: number; className?: string }) {
  const petals = variant === 1 ? 6 : 5
  return (
    <svg viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="1.1" strokeLinecap="round" aria-hidden className={className}>
      {variant === 2 ? (
        <>
          <path d="M16 30V14" />
          <path d="M16 22c-3-1-6-4-6-8 3 1 6 4 6 8Z" />
          <path d="M16 19c3-1 6-4 6-8-3 1-6 4-6 8Z" />
          <ellipse cx="16" cy="8" rx="3.2" ry="5" />
          <path d="M13 6c1 2 5 2 6 0" />
        </>
      ) : (
        <>
          {Array.from({ length: petals }, (_, i) => (
            <ellipse key={i} cx="16" cy="9" rx="3.6" ry="7" transform={`rotate(${(360 / petals) * i} 16 16)`} />
          ))}
          <circle cx="16" cy="16" r="2.4" />
          <path d="M16 13.6v-2M18 14.5l1.4-1.4M14 14.5l-1.4-1.4" />
        </>
      )}
    </svg>
  )
}

export function QuoteGlyph({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 40" aria-hidden className={className} fill="currentColor">
      <path d="M0 40V24C0 10 6 2 18 0l2 6C13 8 10 12 10 18h9v22H0Zm28 0V24c0-14 6-22 18-24l2 6c-7 2-10 6-10 12h9v22H28Z" />
    </svg>
  )
}
