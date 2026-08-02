type IconProps = {
  className?: string
}

const defaults = {
  width: 24,
  height: 24,
  viewBox: '0 0 24 24',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.8,
  strokeLinecap: 'round' as const,
  strokeLinejoin: 'round' as const,
  'aria-hidden': true,
}

export function ArrowUpRight({ className }: IconProps) {
  return (
    <svg {...defaults} className={className}>
      <path d="M7 17 17 7M8 7h9v9" />
    </svg>
  )
}

export function ArrowDown({ className }: IconProps) {
  return (
    <svg {...defaults} className={className}>
      <path d="m7 10 5 5 5-5" />
    </svg>
  )
}

export function Check({ className }: IconProps) {
  return (
    <svg {...defaults} className={className}>
      <path d="m5 12 4 4L19 6" />
    </svg>
  )
}

export function Compass({ className }: IconProps) {
  return (
    <svg {...defaults} className={className}>
      <circle cx="12" cy="12" r="9" />
      <path d="m15.5 8.5-2 5-5 2 2-5 5-2Z" />
    </svg>
  )
}

export function Spark({ className }: IconProps) {
  return (
    <svg {...defaults} className={className}>
      <path d="M12 3c.7 4.5 2.5 6.3 7 7-4.5.7-6.3 2.5-7 7-.7-4.5-2.5-6.3-7-7 4.5-.7 6.3-2.5 7-7Z" />
      <path d="M19 16c.2 1.8 1.2 2.8 3 3-1.8.2-2.8 1.2-3 3-.2-1.8-1.2-2.8-3-3 1.8-.2 2.8-1.2 3-3Z" />
    </svg>
  )
}

export function Calendar({ className }: IconProps) {
  return (
    <svg {...defaults} className={className}>
      <rect x="3" y="5" width="18" height="16" rx="2" />
      <path d="M16 3v4M8 3v4M3 10h18" />
    </svg>
  )
}

export function Chart({ className }: IconProps) {
  return (
    <svg {...defaults} className={className}>
      <path d="M4 20V10M10 20V4M16 20v-7M22 20H2" />
    </svg>
  )
}

export function Message({ className }: IconProps) {
  return (
    <svg {...defaults} className={className}>
      <path d="M21 15a4 4 0 0 1-4 4H8l-5 3V7a4 4 0 0 1 4-4h10a4 4 0 0 1 4 4v8Z" />
      <path d="M8 9h8M8 13h5" />
    </svg>
  )
}

export function Shield({ className }: IconProps) {
  return (
    <svg {...defaults} className={className}>
      <path d="M12 22s8-3.5 8-10V5l-8-3-8 3v7c0 6.5 8 10 8 10Z" />
      <path d="m8.5 12 2.2 2.2 4.8-5" />
    </svg>
  )
}

export function User({ className }: IconProps) {
  return (
    <svg {...defaults} className={className}>
      <circle cx="12" cy="8" r="4" />
      <path d="M4 21a8 8 0 0 1 16 0" />
    </svg>
  )
}

export function Clock({ className }: IconProps) {
  return (
    <svg {...defaults} className={className}>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7v5l3 2" />
    </svg>
  )
}

export function MenuIcon({ className }: IconProps) {
  return (
    <svg {...defaults} className={className}>
      <path d="M4 7h16M4 12h16M4 17h16" />
    </svg>
  )
}

export function CloseIcon({ className }: IconProps) {
  return (
    <svg {...defaults} className={className}>
      <path d="m6 6 12 12M18 6 6 18" />
    </svg>
  )
}
