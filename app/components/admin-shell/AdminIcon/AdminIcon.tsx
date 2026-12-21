import type { ReactElement } from 'react'
import type { AdminNavIconName } from '../../../../lib/admin-shell/navigation'

type AdminIconProps = {
  name: AdminNavIconName
  className?: string
  size?: number
}

export default function AdminIcon({ name, className = '', size = 20 }: AdminIconProps) {
  const icons: Record<AdminNavIconName, ReactElement> = {
    home: (
      <path
        fill="currentColor"
        d="M12 3l8 6.5V20a1 1 0 0 1-1 1h-5v-6H10v6H5a1 1 0 0 1-1-1v-10.5L12 3zm6 7.2L12 5.8 6 10.2V19h2v-6h8v6h2v-8.8z"
      />
    ),
    calendar: (
      <path
        fill="currentColor"
        d="M7 2a1 1 0 0 1 1 1v1h8V3a1 1 0 1 1 2 0v1h1a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h1V3a1 1 0 0 1 1-1zm11 8H6v8h12v-8z"
      />
    ),
    mail: (
      <path
        fill="currentColor"
        d="M4 5a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V5zm2 0v.3l6 4 6-4V5H6zm12 2.4l-5.6 3.7a1 1 0 0 1-1 0L6 7.4V19h12V7.4z"
      />
    ),
    users: (
      <path
        fill="currentColor"
        d="M9 11a4 4 0 1 1 0-8 4 4 0 0 1 0 8zm0 2c-3.9 0-7 2-7 4.5V20h14v-2.5C16 15 12.9 13 9 13zm9.5-9a3 3 0 1 1 0 6 3 3 0 0 1 0-6zm1.5 8.5c2.2.6 3.9 2.1 3.9 4V20H18v-2c0-1.1-.4-2.1-1-3z"
      />
    ),
    graduationCap: (
      <path
        fill="currentColor"
        d="M12 3 1 9.5 12 16l5.2-3 2.8 1.6V20h4v-8.9L23 9.5 12 3zm0 3.6 7.4 4.4L12 15 4.6 11 12 6.6zM6 13.5v2.8l6 3.4 6-3.4v-2.8l-6 3.4-6-3.4z"
      />
    ),
    heart: (
      <path
        fill="currentColor"
        d="M12 20.5l-1.1-1C5.4 14.9 2 12.1 2 8.5 2 5.9 4 4 6.5 4c1.5 0 2.9.7 3.8 1.8L12 7.5l1.7-1.7C14.6 4.7 16 4 17.5 4 20 4 22 5.9 22 8.5c0 3.6-3.4 6.4-8.9 11L12 20.5z"
      />
    ),
    playSquare: (
      <path
        fill="currentColor"
        d="M5 4a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v16a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V4zm3 1v14h10V5H8zm3.2 3.7 5.8 3.3-5.8 3.3V8.7z"
      />
    ),
    shoppingBag: (
      <path
        fill="currentColor"
        d="M7 7V6a5 5 0 1 1 10 0v1h2a1 1 0 0 1 1 1v13a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V8a1 1 0 0 1 1-1h2zm2 0h6V6a3 3 0 1 0-6 0v1zm-3 2v11h12V9H6z"
      />
    ),
    package: (
      <path
        fill="currentColor"
        d="M12 2 2 7.5v9L12 22l10-5.5v-9L12 2zm0 2.2 6.8 3.8L12 11.8 5.2 8l6.8-3.8zM4 10.2l7 3.8v6.9l-7-3.8v-6.9zm9 10.7v-6.9l7-3.8v6.9l-7 3.8z"
      />
    ),
    coins: (
      <>
        <path
          fill="currentColor"
          d="M12 3.5c-3.6 0-6.5 1.2-6.5 2.7v1.1c0 1.5 2.9 2.7 6.5 2.7s6.5-1.2 6.5-2.7V6.2c0-1.5-2.9-2.7-6.5-2.7zm-4.8 3.9c.9.9 2.8 1.5 4.8 1.5s3.9-.6 4.8-1.5c-.9-.9-2.8-1.5-4.8-1.5s-3.9.6-4.8 1.5zM5.5 11.2v1.8c0 1.5 2.9 2.7 6.5 2.7s6.5-1.2 6.5-2.7v-1.8c-1.4 1.1-3.7 1.8-6.5 1.8s-5.1-.7-6.5-1.8zm0 4.5v1.8c0 1.5 2.9 2.7 6.5 2.7s6.5-1.2 6.5-2.7v-1.8c-1.4 1.1-3.7 1.8-6.5 1.8s-5.1-.7-6.5-1.8z"
          opacity="0.22"
        />
        <path
          fill="none"
          stroke="currentColor"
          strokeWidth="1.35"
          strokeLinecap="round"
          d="M5.5 9.5c0-1.5 2.9-2.7 6.5-2.7s6.5 1.2 6.5 2.7M5.5 13.8c0-1.5 2.9-2.7 6.5-2.7s6.5 1.2 6.5 2.7M5.5 18.1c0-1.5 2.9-2.7 6.5-2.7s6.5 1.2 6.5 2.7"
        />
        <path
          fill="none"
          stroke="currentColor"
          strokeWidth="1.35"
          d="M5.5 9.5v8.6M18.5 9.5v8.6"
        />
      </>
    ),
    panelsTopLeft: (
      <path
        fill="currentColor"
        d="M3 4a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v16a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V4zm2 0v6h6V4H5zm8 0v6h6V4h-6zM5 12v8h6v-8H5zm8 0v8h6v-8h-6z"
      />
    ),
    star: (
      <path
        fill="currentColor"
        d="M12 2l2.6 6.4L21 9.5l-5 4.2 1.6 6.3L12 16.8 6.4 20l1.6-6.3-5-4.2 6.4-1.1L12 2z"
      />
    ),
    settings: (
      <path
        fill="currentColor"
        d="M12 8a4 4 0 1 1 0 8 4 4 0 0 1 0-8zm8.4 4a7.8 7.8 0 0 0-.1-1l2-1.6-2-3.4-2.4 1a8 8 0 0 0-1.7-1L16 2h-4l-.2 2.9a8 8 0 0 0-1.7 1l-2.4-1-2 3.4 2 1.6a7.8 7.8 0 0 0 0 2l-2 1.6 2 3.4 2.4-1a8 8 0 0 0 1.7 1L12 22h4l.2-2.9a8 8 0 0 0 1.7-1l2.4 1 2-3.4-2-1.6c.1-.3.1-.7.1-1z"
      />
    ),
  }

  return (
    <svg className={className} width={size} height={size} viewBox="0 0 24 24" aria-hidden="true">
      {icons[name]}
    </svg>
  )
}