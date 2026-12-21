import Link from 'next/link'
import {
  buildAdminStudentListQueryString,
  type AdminStudentListParams,
} from '../../../../lib/students/validators/admin-student-list'
import styles from './StudentManagement.module.scss'

type StudentListPaginationProps = {
  params: AdminStudentListParams
  page: number
  totalPages: number
  totalItems: number
  pageSize: number
}

export default function StudentListPagination({
  params,
  page,
  totalPages,
  totalItems,
  pageSize,
}: StudentListPaginationProps) {
  if (totalPages <= 1) {
    return null
  }

  const start = totalItems === 0 ? 0 : (page - 1) * pageSize + 1
  const end = Math.min(page * pageSize, totalItems)

  const pages = Array.from({ length: totalPages }, (_, index) => index + 1).filter((pageNumber) => {
    return pageNumber === 1 || pageNumber === totalPages || Math.abs(pageNumber - page) <= 1
  })

  return (
    <nav className={styles.pagination} aria-label="עימוד רשימת סטודנטים">
      <span>
        מציג {start}-{end} מתוך {totalItems} סטודנטים
      </span>
      <div className={styles.paginationLinks}>
        {page > 1 ? (
          <Link
            href={`/admin/students${buildAdminStudentListQueryString(params, { page: page - 1 })}`}
            className={styles.pageLink}
          >
            הקודם
          </Link>
        ) : null}
        {pages.map((pageNumber) => (
          <Link
            key={pageNumber}
            href={`/admin/students${buildAdminStudentListQueryString(params, { page: pageNumber })}`}
            className={pageNumber === page ? styles.pageLinkActive : styles.pageLink}
            aria-current={pageNumber === page ? 'page' : undefined}
          >
            {pageNumber}
          </Link>
        ))}
        {page < totalPages ? (
          <Link
            href={`/admin/students${buildAdminStudentListQueryString(params, { page: page + 1 })}`}
            className={styles.pageLink}
          >
            הבא
          </Link>
        ) : null}
      </div>
    </nav>
  )
}