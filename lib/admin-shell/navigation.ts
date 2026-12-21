export type AdminNavIconName =
  | 'home'
  | 'calendar'
  | 'mail'
  | 'users'
  | 'graduationCap'
  | 'heart'
  | 'playSquare'
  | 'shoppingBag'
  | 'package'
  | 'coins'
  | 'panelsTopLeft'
  | 'star'
  | 'settings'

export type AdminNavItem = {
  id: string
  label: string
  href?: string
  disabled?: boolean
  icon: AdminNavIconName
}

export type AdminNavGroup = {
  id: string
  /** Hebrew section label; omit for general / system groups per design */
  label?: string
  items: AdminNavItem[]
}

export const adminShellNavGroups: AdminNavGroup[] = [
  {
    id: 'general',
    items: [
      { id: 'overview', label: 'סקירה כללית', href: '/admin', icon: 'home' },
      { id: 'calendar', label: 'יומן', disabled: true, icon: 'calendar' },
      { id: 'inquiries', label: 'פניות חדשות', disabled: true, icon: 'mail' },
    ],
  },
  {
    id: 'learning',
    label: 'ניהול לימודים',
    items: [
      { id: 'students', label: 'סטודנטים', href: '/admin/students', icon: 'users' },
      { id: 'private-lessons', label: 'שיעורים פרטיים', disabled: true, icon: 'graduationCap' },
      { id: 'personal-guidance', label: 'ליווי אישי', disabled: true, icon: 'heart' },
      { id: 'courses', label: 'קורסים דיגיטליים', href: '/admin/courses', icon: 'playSquare' },
    ],
  },
  {
    id: 'business',
    label: 'ניהול עסק',
    items: [
      { id: 'orders', label: 'הזמנות', disabled: true, icon: 'shoppingBag' },
      { id: 'products', label: 'מוצרים', disabled: true, icon: 'package' },
      { id: 'finance', label: 'כספים', disabled: true, icon: 'coins' },
    ],
  },
  {
    id: 'website',
    label: 'ניהול האתר',
    items: [
      { id: 'content', label: 'ניהול תוכן', disabled: true, icon: 'panelsTopLeft' },
      { id: 'testimonials', label: 'המלצות', disabled: true, icon: 'star' },
    ],
  },
  {
    id: 'system',
    items: [{ id: 'settings', label: 'הגדרות', disabled: true, icon: 'settings' }],
  },
]

export function flattenAdminNavItems(groups: AdminNavGroup[] = adminShellNavGroups): AdminNavItem[] {
  return groups.flatMap((group) => group.items)
}

export function isAdminNavItemInteractive(item: AdminNavItem): boolean {
  return Boolean(item.href && !item.disabled)
}

export function getAdminActiveNavItemId(
  pathname: string,
  items: AdminNavItem[] = flattenAdminNavItems(),
): string | null {
  const exactMatch = items.find((item) => item.href === pathname)
  if (exactMatch) {
    return exactMatch.id
  }

  const prefixMatches = items
    .filter((item) => item.href && item.href !== '/admin' && pathname.startsWith(`${item.href}/`))
    .sort((left, right) => (right.href?.length ?? 0) - (left.href?.length ?? 0))

  return prefixMatches[0]?.id ?? null
}

export function isAdminNavItemActive(
  pathname: string,
  item: AdminNavItem,
  items: AdminNavItem[] = flattenAdminNavItems(),
): boolean {
  return getAdminActiveNavItemId(pathname, items) === item.id
}