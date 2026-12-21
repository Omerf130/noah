import { describe, expect, it } from 'vitest'
import {
  STUDENT_STATUS_MENU_GAP_PX,
  STUDENT_STATUS_MENU_MAX_WIDTH_PX,
  computeStudentStatusMenuPosition,
} from '../../../app/components/admin/students/StudentStatusControl/compute-status-menu-position'

describe('computeStudentStatusMenuPosition', () => {
  it('aligns menu to trigger physical right and opens below by default', () => {
    const triggerRect = { top: 200, right: 520, bottom: 232 }
    const menuHeight = 160
    const position = computeStudentStatusMenuPosition(triggerRect, menuHeight, {
      width: 1280,
      height: 800,
    })

    expect(position.width).toBe(STUDENT_STATUS_MENU_MAX_WIDTH_PX)
    expect(position.top).toBe(triggerRect.bottom + STUDENT_STATUS_MENU_GAP_PX)
    expect(position.left).toBe(triggerRect.right - STUDENT_STATUS_MENU_MAX_WIDTH_PX)
  })

  it('opens upward when there is insufficient space below', () => {
    const triggerRect = { top: 720, right: 520, bottom: 752 }
    const menuHeight = 180
    const position = computeStudentStatusMenuPosition(triggerRect, menuHeight, {
      width: 1280,
      height: 800,
    })

    expect(position.top).toBe(triggerRect.top - menuHeight - STUDENT_STATUS_MENU_GAP_PX)
  })

  it('clamps horizontal position inside the viewport', () => {
    const triggerRect = { top: 200, right: 100, bottom: 232 }
    const position = computeStudentStatusMenuPosition(triggerRect, 120, {
      width: 400,
      height: 800,
    })

    expect(position.left).toBeGreaterThanOrEqual(12)
    expect(position.left + position.width).toBeLessThanOrEqual(400 - 12)
  })
})