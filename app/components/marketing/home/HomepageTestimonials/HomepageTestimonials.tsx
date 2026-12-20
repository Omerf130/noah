'use client'

import { useCallback, useEffect, useRef, useState } from 'react'
import Image from 'next/image'
import Container from '../../../ui/Container/Container'
import { homepageTestimonials } from '../../../../../lib/content/homepage'
import TestimonialsBackground from './TestimonialsBackground'
import styles from './HomepageTestimonials.module.scss'

const slides = homepageTestimonials.slides
const SLIDE_COUNT = slides.length

function modIndex(index: number) {
  return (index + SLIDE_COUNT) % SLIDE_COUNT
}

function NavChevron({ direction }: { direction: 'prev' | 'next' }) {
  const path =
    direction === 'prev'
      ? 'M15 6l-6 6 6 6'
      : 'M9 18l6-6-6-6'

  return (
    <svg width="28" height="28" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d={path}
        stroke="currentColor"
        strokeWidth="2.25"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

type NavButtonProps = {
  direction: 'prev' | 'next'
  onClick: () => void
  className: string
}

function NavButton({ direction, onClick, className }: NavButtonProps) {
  const label = direction === 'prev' ? 'המלצה קודמת' : 'המלצה הבאה'
  return (
    <button type="button" className={className} onClick={onClick} aria-label={label}>
      <NavChevron direction={direction} />
    </button>
  )
}

export default function HomepageTestimonials() {
  const [activeIndex, setActiveIndex] = useState(0)
  const [reduceMotion, setReduceMotion] = useState(false)
  const [isCompact, setIsCompact] = useState(false)
  const touchStartX = useRef<number | null>(null)

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)')
    const apply = () => setReduceMotion(mq.matches)
    apply()
    mq.addEventListener('change', apply)
    return () => mq.removeEventListener('change', apply)
  }, [])

  useEffect(() => {
    const mq = window.matchMedia('(max-width: 900px)')
    const apply = () => setIsCompact(mq.matches)
    apply()
    mq.addEventListener('change', apply)
    return () => mq.removeEventListener('change', apply)
  }, [])

  const goTo = useCallback((index: number) => {
    setActiveIndex(modIndex(index))
  }, [])

  const goNext = useCallback(() => {
    goTo(activeIndex + 1)
  }, [activeIndex, goTo])

  const goPrev = useCallback(() => {
    goTo(activeIndex - 1)
  }, [activeIndex, goTo])

  const onKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
    if (event.key === 'ArrowRight') {
      event.preventDefault()
      goPrev()
    } else if (event.key === 'ArrowLeft') {
      event.preventDefault()
      goNext()
    } else if (event.key === 'Home') {
      event.preventDefault()
      goTo(0)
    } else if (event.key === 'End') {
      event.preventDefault()
      goTo(SLIDE_COUNT - 1)
    }
  }

  const onTouchStart = (event: React.TouchEvent) => {
    touchStartX.current = event.touches[0]?.clientX ?? null
  }

  const onTouchEnd = (event: React.TouchEvent) => {
    const start = touchStartX.current
    touchStartX.current = null
    if (start === null) return
    const end = event.changedTouches[0]?.clientX
    if (end === undefined) return
    const delta = end - start
    if (Math.abs(delta) < 48) return
    if (delta < 0) goNext()
    else goPrev()
  }

  const offsets = isCompact ? [0] : [-1, 0, 1]

  const pagination = (
    <div className={styles.pagination} role="tablist" aria-label="בחירת המלצה">
      {slides.map((slide, index) => (
        <button
          key={slide.id}
          type="button"
          role="tab"
          className={`${styles.dot} ${index === activeIndex ? styles.dotActive : ''}`}
          aria-label={`המלצה ${index + 1} מתוך ${SLIDE_COUNT}`}
          aria-selected={index === activeIndex}
          onClick={() => goTo(index)}
        />
      ))}
    </div>
  )

  return (
    <section
      className={styles.section}
      aria-labelledby="homepage-testimonials-title"
    >
      <TestimonialsBackground />
      <Container className={styles.inner}>
        <header className={styles.header}>
          <h2 id="homepage-testimonials-title" className={styles.title}>
            {homepageTestimonials.title}
          </h2>
          <p className={styles.subtitle}>{homepageTestimonials.subtitle}</p>
        </header>

        <div className={styles.galleryArea}>
          <div className={styles.galleryShell}>
            <NavButton
              direction="prev"
              onClick={goPrev}
              className={`${styles.navButton} ${styles.navPrev} ${styles.navDesktop}`}
            />

            <div
              className={styles.gallery}
              role="region"
              aria-roledescription="קרוסלה"
              aria-label="גלריית המלצות"
              tabIndex={0}
              onKeyDown={onKeyDown}
              onTouchStart={onTouchStart}
              onTouchEnd={onTouchEnd}
            >
              <div className={`${styles.stage} ${reduceMotion ? styles.stageReduced : ''}`}>
                {offsets.map((offset) => {
                  const slideIndex = modIndex(activeIndex + offset)
                  const slide = slides[slideIndex]
                  const slideClass =
                    offset === 0
                      ? styles.slideActive
                      : offset === -1
                        ? styles.slidePrev
                        : styles.slideNext

                  return (
                    <div
                      key={offset}
                      className={`${styles.slide} ${slideClass}`}
                      aria-hidden={offset !== 0}
                    >
                      <div className={styles.slideFrame}>
                        <Image
                          key={slide.id}
                          src={slide.src}
                          alt={offset === 0 ? slide.alt : ''}
                          width={slide.width}
                          height={slide.height}
                          className={styles.slideImage}
                          sizes={
                            isCompact
                              ? '(max-width: 900px) 88vw, 34vw'
                              : '(max-width: 900px) 88vw, 30vw'
                          }
                          draggable={false}
                        />
                      </div>
                    </div>
                  )
                })}
              </div>
            </div>

            <NavButton
              direction="next"
              onClick={goNext}
              className={`${styles.navButton} ${styles.navNext} ${styles.navDesktop}`}
            />
          </div>

          <div className={styles.controlsBar}>
            <NavButton
              direction="prev"
              onClick={goPrev}
              className={`${styles.navButton} ${styles.navMobile}`}
            />
            {pagination}
            <NavButton
              direction="next"
              onClick={goNext}
              className={`${styles.navButton} ${styles.navMobile}`}
            />
          </div>
        </div>

        <p className={styles.srOnly} aria-live="polite">
          המלצה {activeIndex + 1} מתוך {SLIDE_COUNT}
        </p>
      </Container>
    </section>
  )
}