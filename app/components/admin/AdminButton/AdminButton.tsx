'use client'

import Link from 'next/link'
import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from 'react'
import styles from './AdminButton.module.scss'

type Variant = 'primary' | 'secondary' | 'outline' | 'ghost' | 'destructive'

type BaseProps = {
  variant?: Variant
  children: ReactNode
  className?: string
  isLoading?: boolean
  fullWidthMobile?: boolean
  iconOnly?: boolean
}

type AdminButtonAsButton = BaseProps &
  ButtonHTMLAttributes<HTMLButtonElement> & { href?: undefined }

type AdminButtonAsLink = BaseProps &
  Omit<AnchorHTMLAttributes<HTMLAnchorElement>, 'href'> & { href: string }

type AdminButtonProps = AdminButtonAsButton | AdminButtonAsLink

export default function AdminButton({
  variant = 'primary',
  children,
  className = '',
  isLoading = false,
  fullWidthMobile = false,
  iconOnly = false,
  ...props
}: AdminButtonProps) {
  const classNames = [
    styles.button,
    styles[variant],
    iconOnly ? styles.iconOnly : '',
    fullWidthMobile ? styles.fullWidthMobile : '',
    className,
  ]
    .filter(Boolean)
    .join(' ')

  if ('href' in props && props.href) {
    const { href, ...linkProps } = props as AdminButtonAsLink
    return (
      <Link href={href} className={classNames} {...linkProps}>
        {children}
      </Link>
    )
  }

  const { type = 'button', disabled, ...buttonProps } = props as AdminButtonAsButton

  return (
    <button type={type} className={classNames} disabled={disabled || isLoading} {...buttonProps}>
      {isLoading ? 'טוען...' : children}
    </button>
  )
}