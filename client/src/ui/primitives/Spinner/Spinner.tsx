import { cx } from '../../../ui/cx'
import styles from './spinner.module.css'

export type SpinnerProps = {
  size?: 'sm' | 'md' | 'lg'
  className?: string
  label?: string
}

const sizeClass: Record<NonNullable<SpinnerProps['size']>, string> = {
  sm: styles.sm,
  md: styles.md,
  lg: styles.lg,
}

export function Spinner({ size = 'md', className, label = 'Loading' }: SpinnerProps) {
  return (
    <span className={cx(styles.wrap, className)} role="status" aria-label={label}>
      <span className={cx(styles.spinner, sizeClass[size])} aria-hidden="true" />
    </span>
  )
}

