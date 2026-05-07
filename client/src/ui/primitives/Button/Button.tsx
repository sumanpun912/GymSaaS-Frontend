import { type ButtonHTMLAttributes, forwardRef } from 'react'
import { cx } from '../../../ui/cx'
import { Spinner } from '../Spinner/Spinner'
import styles from './button.module.css'

export type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: 'primary' | 'secondary' | 'danger' | 'ghost'
  size?: 'sm' | 'md'
  loading?: boolean
}

const variantClass: Record<NonNullable<ButtonProps['variant']>, string> = {
  primary: styles.primary,
  secondary: styles.secondary,
  danger: styles.danger,
  ghost: styles.ghost,
}

const sizeClass: Record<NonNullable<ButtonProps['size']>, string> = {
  sm: styles.sm,
  md: styles.md,
}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(function Button(
  { className, variant = 'primary', size = 'md', loading = false, disabled, children, ...rest },
  ref,
) {
  const isDisabled = disabled || loading
  return (
    <button
      ref={ref}
      type={rest.type ?? 'button'}
      className={cx(styles.base, variantClass[variant], sizeClass[size], className)}
      disabled={isDisabled}
      aria-disabled={isDisabled}
      aria-busy={loading || undefined}
      {...rest}
    >
      {loading ? <Spinner size="sm" className={styles.spinner} label="Loading" /> : null}
      <span className={styles.label}>{children}</span>
    </button>
  )
})

