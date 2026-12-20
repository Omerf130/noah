import Image from 'next/image'
import styles from './MeetNoaBackground.module.scss'

export default function MeetNoaBackground() {
  return (
    <div className={styles.artwork} aria-hidden="true">
      <div className={styles.decorationFrame}>
        <Image
          src="/pics/meet-noa-decoration.png"
          alt=""
          fill
          className={styles.decorationImage}
          sizes="(max-width: 900px) 100vw, 55vw"
        />
      </div>
    </div>
  )
}