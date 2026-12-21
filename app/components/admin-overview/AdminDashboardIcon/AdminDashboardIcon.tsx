import type { ReactElement } from 'react'
import AdminIcon from '../../admin-shell/AdminIcon/AdminIcon'
import type { AdminDashboardIconName, AdminDashboardOnlyIconName } from '../../../../lib/admin-dashboard/icons'
import type { AdminNavIconName } from '../../../../lib/admin-shell/navigation'

type AdminDashboardIconProps = {
  name: AdminDashboardIconName
  className?: string
  size?: number
}

const NAV_ICONS = new Set<AdminNavIconName>([
  'home',
  'calendar',
  'mail',
  'users',
  'graduationCap',
  'heart',
  'playSquare',
  'shoppingBag',
  'package',
  'coins',
  'panelsTopLeft',
  'star',
  'settings',
])

function isNavIcon(name: AdminDashboardIconName): name is AdminNavIconName {
  return NAV_ICONS.has(name as AdminNavIconName)
}

const dashboardOnlyIcons: Record<AdminDashboardOnlyIconName, ReactElement> = {
  chartLine: (
    <path
      fill="currentColor"
      d="M4 19a1 1 0 0 1-1-1V5a1 1 0 1 1 2 0v12h16a1 1 0 0 1 0 2H4zm4-7a1 1 0 0 1 1-1h1v5H9a1 1 0 0 1-1-1zm4-4a1 1 0 0 1 1-1h1v9h-1a1 1 0 0 1-1-1V8zm4 2a1 1 0 0 1 1-1h1v7h-1a1 1 0 0 1-1-1v-5z"
    />
  ),
  bolt: (
    <path
      fill="currentColor"
      d="M13 2 4 14h7l-1 8 10-14h-7l0-6z"
    />
  ),
  bell: (
    <path
      fill="currentColor"
      d="M12 2a5 5 0 0 0-5 5v2.1c0 .9-.3 1.8-.9 2.5L5 13.5V15h14v-1.5l-1.1-1.9c-.6-.7-.9-1.6-.9-2.5V7a5 5 0 0 0-5-5zm-2 16a2 2 0 0 0 4 0h-4z"
    />
  ),
  calendarPlus: (
    <path
      fill="currentColor"
      d="M7 2a1 1 0 0 1 1 1v1h8V3a1 1 0 1 1 2 0v1h1a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h1V3a1 1 0 0 1 1-1zm11 7H6v8h5v2H6a1 1 0 0 1-1-1V8h13v1zm-2 5h2v2h-2v2h-2v-2h-2v-2h2v-2h2v2z"
    />
  ),
  userPlus: (
    <path
      fill="currentColor"
      d="M9 11a4 4 0 1 1 0-8 4 4 0 0 1 0 8zm0 2c-3.9 0-7 2-7 4.5V20h6v-2h-4c.2-1.2 1.3-2.5 3.3-2.7l4.7.1v-2.1l-1.2-.1C12.2 13 10.6 13 9 13zm8.5-8a3 3 0 1 1 0 6 3 3 0 0 1 0-6zm2 8h-3v2h3v3h2v-3h3v-2h-3v-3h-2v3z"
    />
  ),
  bagPlus: (
    <path
      fill="currentColor"
      d="M7 7V6a5 5 0 1 1 10 0v1h2a1 1 0 0 1 1 1v13a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V8a1 1 0 0 1 1-1h2zm2 0h6V6a3 3 0 1 0-6 0v1zm7 4h-3v2h3v2h-2v3h-2v-3H9v-2h4v-2zm-7 2v9h10V13H9z"
    />
  ),
  editSite: (
    <path
      fill="currentColor"
      d="M14 3l7 7-9 9H5v-7l9-9zm0 3.8L7 13.8V17h3.2l7-7.2-3.2-3zm-8 14h16v2H6v-2z"
    />
  ),
}

export default function AdminDashboardIcon({ name, className = '', size = 20 }: AdminDashboardIconProps) {
  if (isNavIcon(name)) {
    return <AdminIcon name={name} className={className} size={size} />
  }

  return (
    <svg className={className} width={size} height={size} viewBox="0 0 24 24" aria-hidden="true">
      {dashboardOnlyIcons[name]}
    </svg>
  )
}