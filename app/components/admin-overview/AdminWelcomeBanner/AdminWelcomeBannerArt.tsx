import styles from './AdminWelcomeBannerArt.module.scss'

export default function AdminWelcomeBannerArt() {
  return (
    <div className={styles.decor} aria-hidden="true">
      <svg className={styles.svg} viewBox="0 0 520 140" preserveAspectRatio="none">
        <defs>
          <linearGradient id="adminBannerFade" x1="0%" y1="50%" x2="100%" y2="50%">
            <stop offset="0%" stopColor="#ead4f4" stopOpacity="0.72" />
            <stop offset="38%" stopColor="#ead4f4" stopOpacity="0.28" />
            <stop offset="62%" stopColor="#f8f1fb" stopOpacity="0.06" />
            <stop offset="78%" stopColor="#fcf9ff" stopOpacity="0" />
          </linearGradient>
          <linearGradient id="adminWaveSoft" x1="0%" y1="100%" x2="88%" y2="15%">
            <stop offset="0%" stopColor="#d4b0e6" stopOpacity="0.78" />
            <stop offset="100%" stopColor="#f2e7f7" stopOpacity="0.08" />
          </linearGradient>
          <linearGradient id="adminWaveMid" x1="0%" y1="100%" x2="92%" y2="0%">
            <stop offset="0%" stopColor="#c99bda" stopOpacity="0.62" />
            <stop offset="100%" stopColor="#f5edf9" stopOpacity="0" />
          </linearGradient>
          <linearGradient id="adminWaveLight" x1="0%" y1="100%" x2="75%" y2="25%">
            <stop offset="0%" stopColor="#e8d4ef" stopOpacity="0.82" />
            <stop offset="100%" stopColor="#ffffff" stopOpacity="0" />
          </linearGradient>
          <linearGradient id="adminBannerGoldLine" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#c99b39" stopOpacity="0" />
            <stop offset="32%" stopColor="#c99b39" stopOpacity="0.92" />
            <stop offset="100%" stopColor="#c99b39" stopOpacity="0" />
          </linearGradient>
        </defs>

        <rect width="520" height="140" fill="url(#adminBannerFade)" />

        <path
          d="M-40 150 C40 112 110 126 195 106 C285 86 360 120 540 88 L540 150 L-40 150 Z"
          fill="url(#adminWaveSoft)"
        />
        <path
          d="M-50 150 C35 124 130 108 230 98 C330 88 400 118 540 102 L540 150 L-50 150 Z"
          fill="url(#adminWaveMid)"
        />
        <path
          d="M-20 150 C55 132 150 122 255 112 C350 102 410 124 540 114 L540 150 L-20 150 Z"
          fill="url(#adminWaveLight)"
        />

        <path
          d="M16 100 C110 76 210 112 360 86"
          fill="none"
          stroke="url(#adminBannerGoldLine)"
          strokeWidth="1.65"
          strokeLinecap="round"
        />
        <path
          d="M48 82 C155 58 265 98 400 72"
          fill="none"
          stroke="url(#adminBannerGoldLine)"
          strokeWidth="0.95"
          strokeLinecap="round"
          opacity="0.55"
        />

        <circle cx="96" cy="86" r="2.1" fill="#c99b39" opacity="0.95" />
        <circle cx="176" cy="96" r="1.6" fill="#d4b8f0" opacity="0.95" />
        <circle cx="264" cy="78" r="1.9" fill="#c99b39" opacity="0.9" />
        <circle cx="318" cy="94" r="1.4" fill="#e8d4ef" opacity="0.95" />
        <path
          d="M132 70 l1.2 3.4 3.4 1.2-3.4 1.2-1.2 3.4-1.2-3.4-3.4-1.2 3.4-1.2z"
          fill="#e8d070"
          opacity="0.92"
        />
        <path
          d="M228 64 l1 2.6 2.6 1-2.6 1-1 2.6-1-2.6-2.6-1 2.6-1z"
          fill="#f0dfa0"
          opacity="0.88"
        />
      </svg>
    </div>
  )
}