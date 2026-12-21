import type { AdminNavIconName } from '../admin-shell/navigation'

export type AdminDashboardOnlyIconName =
  | 'chartLine'
  | 'bolt'
  | 'bell'
  | 'calendarPlus'
  | 'userPlus'
  | 'bagPlus'
  | 'editSite'

export type AdminDashboardIconName = AdminNavIconName | AdminDashboardOnlyIconName