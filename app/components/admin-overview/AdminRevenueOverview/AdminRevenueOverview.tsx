import AdminDashboardIcon from '../AdminDashboardIcon/AdminDashboardIcon'
import styles from './AdminRevenueOverview.module.scss'

export default function AdminRevenueOverview() {
  return (
    <section className={styles.card} aria-labelledby="admin-revenue-title">
      <header className={styles.header}>
        <h2 id="admin-revenue-title" className={styles.title}>
          הכנסות בחודש האחרון
        </h2>
        <span className={styles.titleIcon}>
          <AdminDashboardIcon name="chartLine" size={18} />
        </span>
      </header>

      <div className={styles.chartShell}>
        <svg className={styles.chartSvg} viewBox="0 0 400 120" preserveAspectRatio="none" aria-hidden="true">
          <defs>
            <linearGradient id="adminRevenueGrid" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#9455af" stopOpacity="0.11" />
              <stop offset="100%" stopColor="#9455af" stopOpacity="0.04" />
            </linearGradient>
          </defs>
          {[22, 48, 74, 100].map((y) => (
            <line
              key={y}
              x1="20"
              y1={y}
              x2="384"
              y2={y}
              stroke="rgba(81, 34, 103, 0.13)"
              strokeWidth="1"
              strokeDasharray="4 6"
            />
          ))}
          <rect x="20" y="22" width="364" height="78" fill="url(#adminRevenueGrid)" rx="8" />
        </svg>
        <p className={styles.unavailable}>טרם חוברו נתוני הכנסות</p>
      </div>
    </section>
  )
}