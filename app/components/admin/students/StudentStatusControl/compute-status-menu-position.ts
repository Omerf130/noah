export const STUDENT_STATUS_MENU_GAP_PX = 6
export const STUDENT_STATUS_MENU_MAX_WIDTH_PX = 188
export const STUDENT_STATUS_MENU_VIEWPORT_PADDING_PX = 12
export const STUDENT_STATUS_MENU_Z_INDEX = 120

export type StudentStatusMenuPosition = {
  top: number
  left: number
  width: number
}

export type StudentStatusMenuAnchorRect = {
  top: number
  right: number
  bottom: number
}

export function computeStudentStatusMenuPosition(
  triggerRect: StudentStatusMenuAnchorRect,
  menuHeight: number,
  viewport: { width: number; height: number } = {
    width: typeof window !== 'undefined' ? window.innerWidth : 1024,
    height: typeof window !== 'undefined' ? window.innerHeight : 768,
  },
): StudentStatusMenuPosition {
  const width = Math.min(
    viewport.width - STUDENT_STATUS_MENU_VIEWPORT_PADDING_PX * 2,
    STUDENT_STATUS_MENU_MAX_WIDTH_PX,
  )

  const spaceBelow = viewport.height - triggerRect.bottom - STUDENT_STATUS_MENU_GAP_PX
  const spaceAbove = triggerRect.top - STUDENT_STATUS_MENU_GAP_PX
  const openUpward = menuHeight > 0 && spaceBelow < menuHeight && spaceAbove > spaceBelow

  const top = openUpward
    ? triggerRect.top - menuHeight - STUDENT_STATUS_MENU_GAP_PX
    : triggerRect.bottom + STUDENT_STATUS_MENU_GAP_PX

  let left = triggerRect.right - width
  const maxLeft = viewport.width - width - STUDENT_STATUS_MENU_VIEWPORT_PADDING_PX
  left = Math.max(STUDENT_STATUS_MENU_VIEWPORT_PADDING_PX, Math.min(left, maxLeft))

  return { top, left, width }
}

export const STUDENT_STATUS_MENU_OPEN_EVENT = 'noah:student-status-menu-open'

export function notifyStudentStatusMenuOpened(instanceId: string): void {
  document.dispatchEvent(
    new CustomEvent<string>(STUDENT_STATUS_MENU_OPEN_EVENT, { detail: instanceId }),
  )
}