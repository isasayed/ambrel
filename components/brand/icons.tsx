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
