import type { AdminNavIconName } from '../admin-shell/navigation'

export type AdminDashboardOnlyIconName =
  | 'chartLine'
  | 'bolt'
  | 'calendarPlus'
  | 'userPlus'
  | 'bagPlus'
  | 'editSite'

export type AdminDashboardIconName = AdminNavIconName | AdminDashboardOnlyIconName