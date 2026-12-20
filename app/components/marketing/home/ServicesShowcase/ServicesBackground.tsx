import styles from './ServicesBackground.module.scss'

export default function ServicesBackground() {
  return (
    <div className={styles.background} aria-hidden="true">
      <svg
        className={styles.svg}
        viewBox="0 0 1440 520"
        preserveAspectRatio="xMidYMax slice"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <linearGradient id="svcLavenderLayer" x1="0%" y1="100%" x2="100%" y2="35%">
            <stop offset="0%" stopColor="#CFADE8" stopOpacity="0.95" />
            <stop offset="45%" stopColor="#DCC2F0" stopOpacity="0.72" />
            <stop offset="100%" stopColor="#E9D7F6" stopOpacity="0.18" />
          </linearGradient>
          <linearGradient id="svcLavenderMid" x1="50%" y1="100%" x2="50%" y2="0%">
            <stop offset="0%" stopColor="#DCC2F0" stopOpacity="0.88" />
            <stop offset="100%" stopColor="#E9D7F6" stopOpacity="0" />
          </linearGradient>
          <linearGradient id="svcGoldLeft" x1="0%" y1="100%" x2="70%" y2="40%">
            <stop offset="0%" stopColor="#F5CD7A" stopOpacity="0.92" />
            <stop offset="55%" stopColor="#FBE0A0" stopOpacity="0.62" />
            <stop offset="100%" stopColor="#FFF1C4" stopOpacity="0" />
          </linearGradient>
          <linearGradient id="svcGoldRight" x1="100%" y1="100%" x2="30%" y2="45%">
            <stop offset="0%" stopColor="#F5CD7A" stopOpacity="0.9" />
            <stop offset="55%" stopColor="#FBE0A0" stopOpacity="0.58" />
            <stop offset="100%" stopColor="#FFF1C4" stopOpacity="0" />
          </linearGradient>
          <linearGradient id="svcGoldSweep" x1="0%" y1="100%" x2="100%" y2="80%">
            <stop offset="0%" stopColor="#FFF1C4" stopOpacity="0.55" />
            <stop offset="50%" stopColor="#FBE0A0" stopOpacity="0.42" />
            <stop offset="100%" stopColor="#FFF1C4" stopOpacity="0.5" />
          </linearGradient>
        </defs>

        <rect x="0" y="0" width="1440" height="520" fill="#FFFFFF" />

        <path
          fill="url(#svcGoldLeft)"
          d="M0 420 C 80 300, 200 380, 320 290 C 440 205, 520 360, 0 520 Z"
        />
        <path
          fill="url(#svcGoldRight)"
          d="M1440 430 C 1340 310, 1180 395, 1040 285 C 900 180, 820 350, 1440 520 Z"
        />

        <path
          fill="url(#svcLavenderLayer)"
          d="M0 360 C 160 250, 300 400, 470 290 C 640 185, 810 385, 980 270 C 1150 160, 1290 370, 1440 300 L 1440 520 L 0 520 Z"
        />

        <path
          fill="url(#svcLavenderMid)"
          fillOpacity="0.75"
          d="M0 400 C 220 320, 420 450, 620 355 C 820 265, 1020 430, 1220 340 C 1320 295, 1380 365, 1440 385 L 1440 520 L 0 520 Z"
        />

        <path
          fill="url(#svcGoldSweep)"
          d="M0 440 C 200 370, 380 480, 560 400 C 740 325, 920 470, 1100 395 C 1260 330, 1360 420, 1440 405 L 1440 520 L 0 520 Z"
        />

        <ellipse cx="90" cy="515" rx="420" ry="230" fill="#FBE0A0" fillOpacity="0.55" />
        <ellipse cx="1350" cy="515" rx="420" ry="230" fill="#F5CD7A" fillOpacity="0.48" />

        <path
          fill="#E9D7F6"
          fillOpacity="0.42"
          d="M0 460 C 120 420, 240 485, 380 435 C 520 385, 660 470, 800 420 C 940 370, 1080 455, 1220 410 C 1320 378, 1385 445, 1440 430 L 1440 520 L 0 520 Z"
        />

        <path
          fill="none"
          stroke="#D4AD51"
          strokeWidth="2.25"
          strokeLinecap="round"
          strokeOpacity="0.82"
          d="M24 455 C 180 380, 340 430, 500 365 C 660 300, 820 415, 980 350 C 1140 285, 1260 400, 1416 360"
        />
        <path
          fill="none"
          stroke="#D4AD51"
          strokeWidth="1.85"
          strokeLinecap="round"
          strokeOpacity="0.68"
          d="M0 395 C 140 340, 280 395, 420 330 C 560 265, 700 385, 840 315 C 980 245, 1120 370, 1260 305 C 1340 270, 1400 325, 1440 310"
        />
        <path
          fill="none"
          stroke="#CFADE8"
          strokeWidth="2"
          strokeLinecap="round"
          strokeOpacity="0.7"
          d="M60 488 C 220 430, 400 478, 560 418 C 720 358, 880 468, 1040 408 C 1200 348, 1320 458, 1380 425"
        />
      </svg>
    </div>
  )
}