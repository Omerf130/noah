import { describe, expect, it } from 'vitest'
import {
  adminShellNavGroups,
  flattenAdminNavItems,
  getAdminActiveNavItemId,
  isAdminNavItemInteractive,
} from '../navigation'

describe('admin shell navigation', () => {
  it('defines overview, students, and digital courses as interactive destinations', () => {
    const items = flattenAdminNavItems()
    const interactive = items.filter(isAdminNavItemInteractive)

    expect(interactive).toEqual([
      { id: 'overview', label: 'סקירה כללית', href: '/admin', icon: 'home' },
      { id: 'students', label: 'סטודנטים', href: '/admin/students', icon: 'users' },
      {
        id: 'courses',
        label: 'קורסים דיגיטליים',
        href: '/admin/courses',
        icon: 'playSquare',
      },
    ])
    expect(items.filter((item) => item.disabled)).toHaveLength(10)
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

  it('activates nested learning routes without highlighting overview', () => {
    const items = flattenAdminNavItems()

    expect(getAdminActiveNavItemId('/admin/courses', items)).toBe('courses')
    expect(getAdminActiveNavItemId('/admin/courses/some-future-route', items)).toBe('courses')
    expect(getAdminActiveNavItemId('/admin/students', items)).toBe('students')
    expect(getAdminActiveNavItemId('/admin/students/674f1c2d5f5d6f5b6d4b9f01', items)).toBe('students')
    expect(getAdminActiveNavItemId('/admin', items)).toBe('overview')
  })
})