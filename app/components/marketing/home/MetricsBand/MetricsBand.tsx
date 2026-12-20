'use client'

import { useEffect, useRef, useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import Container from '../../../ui/Container/Container'
import SectionBand from '../../SectionBand/SectionBand'
import { heeboMarketing } from '../../marketing-font'
import { homepageMetrics } from '../../../../../lib/content/homepage'
import styles from './MetricsBand.module.scss'

export type MetricBandItem = {
  value?: number
  prefix?: string
  suffix?: string
  displayValue?: string
  label: string
}

type MetricItemProps = {
  metric: MetricBandItem
  index: number
  isVisible: boolean
  reducedMotion: boolean
  panel: boolean
}

function MetricItem({ metric, index, isVisible, reducedMotion, panel }: MetricItemProps) {
  const [count, setCount] = useState(0)
  const hasAnimated = useRef(false)
  const isStatic = typeof metric.displayValue === 'string'
  const hasNumericValue = typeof metric.value === 'number' && !isStatic

  useEffect(() => {
    if (!hasNumericValue || !isVisible || hasAnimated.current) return
    hasAnimated.current = true
    if (reducedMotion) {
      setCount(metric.value ?? 0)
      return
    }
    const startTime = performance.now()
    const duration = 1400

    function tick(now: number) {
      const progress = Math.min((now - startTime) / duration, 1)
      setCount(Math.round((1 - Math.pow(1 - progress, 3)) * (metric.value ?? 0)))
      if (progress < 1) requestAnimationFrame(tick)
    }

    requestAnimationFrame(tick)
  }, [hasNumericValue, isVisible, metric.value, reducedMotion])

  const valueText = isStatic
    ? metric.displayValue
    : hasNumericValue
      ? `${metric.prefix ?? ''}${count}${metric.suffix ?? ''}`
      : metric.label

  return (
    <motion.div
      className={panel ? styles.panelItem : styles.item}
      initial={reducedMotion ? {} : { opacity: 0, y: panel ? 12 : 20 }}
      animate={isVisible ? { opacity: 1, y: 0 } : {}}
      transition={{ delay: reducedMotion ? 0 : index * 0.1 }}
    >
      {panel || hasNumericValue || isStatic ? (
        <>
          <span className={styles.number} dir="ltr">
            {valueText}
          </span>
          <span className={styles.label}>{isStatic || hasNumericValue ? metric.label : ''}</span>
        </>
      ) : (
        <span className={styles.labelOnly}>{metric.label}</span>
      )}
    </motion.div>
  )
}

type MetricsBandProps = {
  metrics?: MetricBandItem[]
  variant?: 'panel' | 'legacy'
}

export default function MetricsBand({
  metrics = [...homepageMetrics],
  variant = 'panel',
}: MetricsBandProps) {
  const sectionRef = useRef<HTMLElement>(null)
  const [isVisible, setIsVisible] = useState(false)
  const reducedMotion = useReducedMotion() ?? false
  const isPanel = variant === 'panel'
  const gridClass =
    metrics.length === 3 ? styles.gridThree : metrics.length === 4 ? styles.gridFour : styles.gridAuto

  useEffect(() => {
    const node = sectionRef.current
    if (!node) return
    const observer = new IntersectionObserver(
      ([entry]) => entry.isIntersecting && setIsVisible(true),
      { threshold: 0.25 },
    )
    observer.observe(node)
    return () => observer.disconnect()
  }, [])

  const body = (
    <section
      ref={sectionRef}
      className={isPanel ? styles.panelSection : styles.wrapper}
      aria-label="נתוני ביצועים"
    >
      <Container>
        <div
          className={
            isPanel
              ? styles.panel
              : [styles.grid, gridClass].filter(Boolean).join(' ')
          }
        >
          {metrics.map((metric, index) => (
            <MetricItem
              key={metric.label}
              metric={metric}
              index={index}
              isVisible={isVisible}
              reducedMotion={reducedMotion}
              panel={isPanel}
            />
          ))}
        </div>
      </Container>
    </section>
  )

  if (isPanel) {
    return <div className={`${styles.panelOuter} ${heeboMarketing.className}`}>{body}</div>
  }

  return (
    <SectionBand variant="purple" className={styles.band}>
      {body}
    </SectionBand>
  )
}