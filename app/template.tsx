// Re-mounts on every navigation, so the CSS fade replays per route (PRD §5.1). No JS, no LCP delay.
export default function Template({ children }: { children: React.ReactNode }) {
  return <div className="animate-page-in">{children}</div>
}
