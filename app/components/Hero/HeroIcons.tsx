type IconProps = {
  className?: string
  size?: number
}

const ctaIconStroke = {
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 2,
  strokeLinecap: 'round' as const,
  strokeLinejoin: 'round' as const,
}

export function HeroIconBook({ className, size = 20 }: IconProps) {
  return (
    <svg className={className} width={size} height={size} viewBox="0 0 24 24" aria-hidden="true">
      <path d="M12 7v14" {...ctaIconStroke} />
      <path
        d="M3.5 5.5A2.5 2.5 0 0 1 6 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H6a3 3 0 0 0-3 3V5.5z"
        {...ctaIconStroke}
      />
      <path
        d="M20.5 5.5A2.5 2.5 0 0 0 18 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7a3 3 0 0 1 3 3V5.5z"
        {...ctaIconStroke}
      />
    </svg>
  )
}

export function HeroIconChat({ className, size = 20 }: IconProps) {
  return (
    <svg className={className} width={size} height={size} viewBox="0 0 24 24" aria-hidden="true">
      <path
        d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8z"
        {...ctaIconStroke}
      />
    </svg>
  )
}

export function HeroIconPhone({ className, size = 18 }: IconProps) {
  return (
    <svg className={className} width={size} height={size} viewBox="0 0 24 24" aria-hidden="true">
      <path
        fill="currentColor"
        d="M6.6 10.8a15.4 15.4 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.25 11.4 11.4 0 0 0 3.6.58 1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1 11.4 11.4 0 0 0 .58 3.6 1 1 0 0 1-.25 1L6.6 10.8z"
      />
    </svg>
  )
}

const benefitIconStroke = {
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 2.2,
  strokeLinecap: 'round' as const,
  strokeLinejoin: 'round' as const,
}

export function HeroIconCheckCircle({ className, size = 28 }: IconProps) {
  return (
    <svg className={className} width={size} height={size} viewBox="0 0 24 24" aria-hidden="true">
      <circle cx="12" cy="12" r="8.75" {...benefitIconStroke} />
      <path d="M8.5 12.25 10.75 14.5 15.75 9.5" {...benefitIconStroke} />
    </svg>
  )
}

export function HeroIconStethoscope({ className, size = 28 }: IconProps) {
  return (
    <svg
      className={className}
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M11 2v2M5 2v2M5 3H4a2 2 0 0 0-2 2v4a6 6 0 0 0 12 0V5a2 2 0 0 0-2-2h-1" />
      <path d="M8 15v1a6 6 0 0 0 12 0v-4" />
      <circle cx="20" cy="10" r="2" />
    </svg>
  )
}

export function HeroIconHeartOutline({ className, size = 28 }: IconProps) {
  return (
    <svg className={className} width={size} height={size} viewBox="0 0 24 24" aria-hidden="true">
      <path
        d="M12 19.35c-5.2-3.55-7.75-6.35-7.75-9.1C4.25 8.45 6.05 6.75 8.1 6.75c1.35 0 2.55.65 3.35 1.7l.55.7.55-.7c.8-1.05 2-1.7 3.35-1.7 2.05 0 3.85 1.7 3.85 3.5 0 2.75-2.55 5.55-7.75 9.1Z"
        {...benefitIconStroke}
      />
    </svg>
  )
}

export function HeroIconLaptop({ className, size = 22 }: IconProps) {
  return (
    <svg className={className} width={size} height={size} viewBox="0 0 24 24" aria-hidden="true">
      <path
        fill="currentColor"
        d="M4 5a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v9H4V5zm16 11v1a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2v-1H2v2a3 3 0 0 0 3 3h14a3 3 0 0 0 3-3v-2h-2z"
      />
    </svg>
  )
}

export function HeroIconGraduation({ className, size = 22 }: IconProps) {
  return (
    <svg className={className} width={size} height={size} viewBox="0 0 24 24" aria-hidden="true">
      <path
        fill="currentColor"
        d="M12 3 1 9l4 2.18V16a1 1 0 0 0 .55.89L12 21l6.45-4.11A1 1 0 0 0 19 16v-4.82L23 9 12 3zm0 2.47 6.24 3.4L12 12.27 5.76 8.87 12 5.47zM7 11.1V15.4L12 18.5l5-3.1v-4.3l-5 3.1-5-3.1z"
      />
    </svg>
  )
}

export function HeroIconHeart({ className, size = 22 }: IconProps) {
  return (
    <svg className={className} width={size} height={size} viewBox="0 0 24 24" aria-hidden="true">
      <path
        fill="currentColor"
        d="M12 20.5l-1.1-1C5.4 14.9 2 12.1 2 8.5 2 5.9 4 4 6.5 4c1.5 0 2.9.7 3.8 1.8L12 7.5l1.7-1.7C14.6 4.7 16 4 17.5 4 20 4 22 5.9 22 8.5c0 3.6-3.4 6.4-8.9 11L12 20.5z"
      />
    </svg>
  )
}