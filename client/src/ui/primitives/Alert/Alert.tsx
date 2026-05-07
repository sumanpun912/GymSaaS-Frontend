import { cx } from '../../../ui/cx'
import styles from './alert.module.css'

export type AlertProps = {
  tone?: 'info' | 'success' | 'warning' | 'danger'
  title?: string
  children: React.ReactNode
  className?: string
}

const toneClass: Record<NonNullable<AlertProps['tone']>, string> = {
  info: styles.info,
  success: styles.success,
  warning: styles.warning,
  danger: styles.danger,
}

export function Alert({ tone = 'info', title, children, className }: AlertProps) {
  return (
    <div className={cx(styles.base, toneClass[tone], className)} role="status">
      {title ? <div className={styles.title}>{title}</div> : null}
      <div className={styles.body}>{children}</div>
    </div>
  )
}

