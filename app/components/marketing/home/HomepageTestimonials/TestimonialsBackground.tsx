import styles from './TestimonialsBackground.module.scss'

export default function TestimonialsBackground() {
  return (
    <div className={styles.artwork} aria-hidden="true">
      <svg
        className={styles.canvas}
        viewBox="0 0 1440 720"
        preserveAspectRatio="xMidYMid slice"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <linearGradient id="testBaseGrad" x1="50%" y1="0%" x2="50%" y2="100%">
            <stop offset="0%" stopColor="#FFF9EF" />
            <stop offset="45%" stopColor="#FFF6E8" />
            <stop offset="100%" stopColor="#FFF3E0" />
          </linearGradient>
          <radialGradient id="testWarmUL" cx="8%" cy="12%" r="42%">
            <stop offset="0%" stopColor="#FFE8A8" stopOpacity="0.55" />
            <stop offset="55%" stopColor="#FFF0C8" stopOpacity="0.22" />
            <stop offset="100%" stopColor="#FFF9EF" stopOpacity="0" />
          </radialGradient>
          <radialGradient id="testWarmUR" cx="96%" cy="8%" r="46%">
            <stop offset="0%" stopColor="#FFE2A0" stopOpacity="0.5" />
            <stop offset="50%" stopColor="#FFF4DC" stopOpacity="0.2" />
            <stop offset="100%" stopColor="#FFF9EF" stopOpacity="0" />
          </radialGradient>
          <radialGradient id="testWarmLL" cx="4%" cy="88%" r="40%">
            <stop offset="0%" stopColor="#FFDF9A" stopOpacity="0.42" />
            <stop offset="60%" stopColor="#F5E8D8" stopOpacity="0.15" />
            <stop offset="100%" stopColor="#FFF6E8" stopOpacity="0" />
          </radialGradient>
          <radialGradient id="testWarmLR" cx="98%" cy="92%" r="38%">
            <stop offset="0%" stopColor="#F9E6B8" stopOpacity="0.48" />
            <stop offset="100%" stopColor="#FFF3E0" stopOpacity="0" />
          </radialGradient>
          <radialGradient id="testLavAccent" cx="78%" cy="18%" r="22%">
            <stop offset="0%" stopColor="#E8D4F5" stopOpacity="0.35" />
            <stop offset="100%" stopColor="#FFF9EF" stopOpacity="0" />
          </radialGradient>
          <linearGradient id="testGoldLineA" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#D5AC4E" stopOpacity="0.2" />
            <stop offset="40%" stopColor="#E8C66D" stopOpacity="0.85" />
            <stop offset="100%" stopColor="#F5D991" stopOpacity="0.25" />
          </linearGradient>
          <linearGradient id="testGoldLineB" x1="100%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#E8C66D" stopOpacity="0.75" />
            <stop offset="100%" stopColor="#D5AC4E" stopOpacity="0.15" />
          </linearGradient>
        </defs>

        <rect width="1440" height="720" fill="url(#testBaseGrad)" />
        <rect width="1440" height="720" fill="url(#testWarmUL)" />
        <rect width="1440" height="720" fill="url(#testWarmUR)" />
        <rect width="1440" height="720" fill="url(#testWarmLL)" />
        <rect width="1440" height="720" fill="url(#testWarmLR)" />
        <ellipse cx="1120" cy="130" rx="280" ry="200" fill="url(#testLavAccent)" />

        <path
          fill="#FFE9B8"
          fillOpacity="0.35"
          d="M -40 120 C 80 40, 220 60, 300 150 C 380 235, 360 360, 250 420 C 140 480, 20 400, -20 280 C -50 200, -80 180, -40 120 Z"
        />
        <path
          fill="#FFF0CE"
          fillOpacity="0.42"
          d="M 1200 -30 C 1320 80, 1380 220, 1340 360 C 1310 460, 1220 540, 1100 520 C 980 500, 900 400, 940 260 C 980 120, 1080 40, 1200 -30 Z"
        />
        <path
          fill="#FFECC0"
          fillOpacity="0.38"
          d="M -60 520 C 40 460, 120 500, 180 580 C 240 660, 200 760, 80 780 C -20 795, -100 700, -80 600 C -70 550, -90 560, -60 520 Z"
        />
        <path
          fill="#F9E2B0"
          fillOpacity="0.32"
          d="M 1480 540 C 1380 500, 1280 540, 1220 620 C 1160 700, 1240 780, 1360 760 C 1460 745, 1520 650, 1480 540 Z"
        />

        <path
          fill="none"
          stroke="url(#testGoldLineA)"
          strokeWidth="2"
          strokeLinecap="round"
          d="M 80 95 C 160 180, 140 280, 220 340 C 300 400, 380 320, 440 250"
        />
        <path
          fill="none"
          stroke="url(#testGoldLineA)"
          strokeWidth="2.1"
          strokeLinecap="round"
          d="M 1320 70 C 1240 150, 1180 250, 1100 310 C 1020 370, 940 300, 860 220"
        />
        <path
          fill="none"
          stroke="url(#testGoldLineB)"
          strokeWidth="2"
          strokeLinecap="round"
          d="M 60 620 C 140 560, 220 590, 300 650"
        />
        <path
          fill="none"
          stroke="url(#testGoldLineB)"
          strokeWidth="1.9"
          strokeLinecap="round"
          strokeOpacity="0.8"
          d="M 1380 660 C 1300 600, 1220 630, 1140 690"
        />
      </svg>
    </div>
  )
}