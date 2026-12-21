import { describe, expect, it } from 'vitest'
import {
  adminShellNavGroups,
  flattenAdminNavItems,
  getAdminActiveNavItemId,
  isAdminNavItemInteractive,
} from '../navigation'

describe('admin shell navigation', () => {
  it('defines overview and digital courses as the only interactive destinations', () => {
    const items = flattenAdminNavItems()
    const interactive = items.filter(isAdminNavItemInteractive)

    expect(interactive).toEqual([
      { id: 'overview', label: 'סקירה כללית', href: '/admin', icon: 'home' },
      {
        id: 'courses',
        label: 'קורסים דיגיטליים',
        href: '/admin/courses',
        icon: 'playSquare',
      },
    ])
    expect(items.filter((item) => item.disabled)).toHaveLength(11)
  })

  it('groups navigation for learning, business and website management', () => {
    expect(adminShellNavGroups.map((group) => group.id)).toEqual([
      'general',
      'learning',
      'business',
      'website',
      'system',
    ])
    expect(adminShellNavGroups.find((group) => group.id === 'learning')?.label).toBe('ניהול לימודים')
  })

  it('activates digital courses nav for nested admin course routes', () => {
    const items = flattenAdminNavItems()

    expect(getAdminActiveNavItemId('/admin/courses', items)).toBe('courses')
    expect(getAdminActiveNavItemId('/admin/courses/some-future-route', items)).toBe('courses')
    expect(getAdminActiveNavItemId('/admin', items)).toBe('overview')
  })
})