import type { AdminDashboardIconName } from './icons'

export type QuickActionDefinition = {
  id: string
  label: string
  icon: AdminDashboardIconName
  enabled: boolean
}

export const overviewQuickActions: QuickActionDefinition[] = [
  { id: 'add-lesson', label: 'הוספת שיעור', icon: 'calendarPlus', enabled: false },
  { id: 'new-student', label: 'סטודנט חדש', icon: 'userPlus', enabled: false },
  { id: 'new-order', label: 'הזמנה חדשה', icon: 'bagPlus', enabled: false },
  { id: 'edit-content', label: 'עריכת תוכן באתר', icon: 'editSite', enabled: false },
]