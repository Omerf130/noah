import { readFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { describe, expect, it } from 'vitest'

const actionsDir = join(dirname(fileURLToPath(import.meta.url)), '../actions')

const serverActionFiles = [
  'create-student.ts',
  'update-student.ts',
  'student-note-actions.ts',
  'student-reminder-actions.ts',
  'archive-student.ts',
  'restore-student.ts',
  'update-student-status.ts',
]

describe('student server action modules', () => {
  it('do not export non-async values from use server files', () => {
    const forbiddenPatterns = [
      /^export const /m,
      /^export type /m,
      /^export function /m,
      /^export \{[^}]*\} from/m,
    ]

    for (const filename of serverActionFiles) {
      const source = readFileSync(join(actionsDir, filename), 'utf8')
      expect(source.includes("'use server'"), filename).toBe(true)

      for (const pattern of forbiddenPatterns) {
        expect(pattern.test(source), `${filename} matched ${pattern}`).toBe(false)
      }
    }
  })
})