'use client'

import Link from 'next/link'
import { useId, useState } from 'react'
import {
  ADMIN_STUDENT_LIST_SORTS,
  MANAGED_STUDENT_SERVICE_FILTERS,
  MANAGED_STUDENT_STATUSES,
} from '../../../../lib/students/constants'
import { getManagedStudentStatusLabel, getManagedStudentSortLabel } from '../../../../lib/students/formatters/display'
import type { AdminStudentListParams } from '../../../../lib/students/validators/admin-student-list'
import { hasActiveAdminStudentListFilters } from '../../../../lib/students/validators/admin-student-list'
import styles from './StudentManagement.module.scss'

type StudentListFiltersProps = {
  params: AdminStudentListParams
  institutions: string[]
}

function getServiceFilterLabel(value: (typeof MANAGED_STUDENT_SERVICE_FILTERS)[number]): string {
  switch (value) {
    case 'private-lessons':
      return 'שיעורים פרטיים'
    case 'personal-mentoring':
      return 'ליווי אישי'
    case 'none':
      return 'ללא שירות משויך'
    default:
      return value
  }
}

function hasSecondaryFilters(params: AdminStudentListParams): boolean {
  return Boolean(params.institution || params.service || params.status || params.sort !== 'joined-desc')
}

export default function StudentListFilters({ params, institutions }: StudentListFiltersProps) {
  const panelId = useId()
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false)
  const secondaryActive = hasSecondaryFilters(params)

  return (
    <section className={styles.filters} aria-label="חיפוש וסינון סטודנטים">
      <form method="get" className={styles.filtersShell}>
        <div className={styles.searchRow}>
          <div className={styles.field}>
            <label className={styles.label} htmlFor="student-search">
              חיפוש
            </label>
            <input
              id="student-search"
              name="q"
              type="search"
              defaultValue={params.q ?? ''}
              className={styles.input}
              placeholder="שם, טלפון או אימייל"
            />
          </div>
          <div className={styles.searchActions}>
            <button type="submit" className={styles.button}>
              חיפוש
            </button>
            <button
              type="button"
              className={[
                styles.filterToggle,
                secondaryActive || hasActiveAdminStudentListFilters(params)
                  ? styles.filterToggleActive
                  : '',
              ]
                .filter(Boolean)
                .join(' ')}
              aria-expanded={mobileFiltersOpen}
              aria-controls={panelId}
              onClick={() => setMobileFiltersOpen((open) => !open)}
            >
              סינון
              {secondaryActive ? <span className={styles.filterToggleDot} aria-hidden="true" /> : null}
            </button>
          </div>
        </div>

        <div
          id={panelId}
          className={[
            styles.filtersGrid,
            mobileFiltersOpen ? styles.filtersGridOpen : '',
          ]
            .filter(Boolean)
            .join(' ')}
        >
          <div className={styles.field}>
            <label className={styles.label} htmlFor="student-institution">
              מוסד לימודים
            </label>
            <select
              id="student-institution"
              name="institution"
              defaultValue={params.institution ?? ''}
              className={styles.select}
            >
              <option value="">הכל</option>
              {institutions.map((institution) => (
                <option key={institution} value={institution}>
                  {institution}
                </option>
              ))}
            </select>
          </div>

          <div className={styles.field}>
            <label className={styles.label} htmlFor="student-service">
              שירות
            </label>
            <select
              id="student-service"
              name="service"
              defaultValue={params.service ?? ''}
              className={styles.select}
            >
              <option value="">הכל</option>
              {MANAGED_STUDENT_SERVICE_FILTERS.map((service) => (
                <option key={service} value={service}>
                  {getServiceFilterLabel(service)}
                </option>
              ))}
            </select>
          </div>

          <div className={styles.field}>
            <label className={styles.label} htmlFor="student-status">
              סטטוס
            </label>
            <select
              id="student-status"
              name="status"
              defaultValue={params.status ?? ''}
              className={styles.select}
            >
              <option value="">הכל (ללא ארכיון)</option>
              {MANAGED_STUDENT_STATUSES.map((status) => (
                <option key={status} value={status}>
                  {getManagedStudentStatusLabel(status)}
                </option>
              ))}
            </select>
          </div>

          <div className={styles.field}>
            <label className={styles.label} htmlFor="student-sort">
              מיון
            </label>
            <select id="student-sort" name="sort" defaultValue={params.sort} className={styles.select}>
              {ADMIN_STUDENT_LIST_SORTS.map((sort) => (
                <option key={sort} value={sort}>
                  {getManagedStudentSortLabel(sort)}
                </option>
              ))}
            </select>
          </div>

          <div className={styles.filterActions}>
            <button type="submit" className={styles.button}>
              החלת סינון
            </button>
            <Link href="/admin/students" className={styles.buttonSecondary}>
              ניקוי
            </Link>
          </div>
        </div>
      </form>
    </section>
  )
}