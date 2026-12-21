export type ScheduleItemType = 'private-lesson' | 'personal-guidance'

export type ScheduleItemStatus = 'scheduled' | 'completed' | 'cancelled'

export type ScheduleItem = {
  id: string
  type: ScheduleItemType
  startsAt: Date
  studentName: string
  status: ScheduleItemStatus
}

export type SchedulePresentation =
  | { status: 'unavailable' }
  | { status: 'available'; items: ScheduleItem[] }

export const overviewSchedule: SchedulePresentation = { status: 'unavailable' }