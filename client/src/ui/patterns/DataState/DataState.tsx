import { Alert } from '../../primitives/Alert/Alert'
import { Spinner } from '../../primitives/Spinner/Spinner'

export type DataStateProps = {
  loading?: boolean
  error?: string | null
  empty?: boolean
  emptyTitle?: string
  emptyBody?: string
  children: React.ReactNode
}

export function DataState({
  loading,
  error,
  empty,
  emptyTitle = 'Nothing here yet',
  emptyBody = 'Try creating your first record.',
  children,
}: DataStateProps) {
  if (loading) {
    return (
      <div style={{ padding: '1rem 0' }}>
        <Spinner /> <span style={{ marginLeft: 8, color: 'var(--ui-muted)' }}>Loading…</span>
      </div>
    )
  }

  if (error) {
    return <Alert tone="danger" title="Something went wrong">{error}</Alert>
  }

  if (empty) {
    return (
      <Alert tone="info" title={emptyTitle}>
        {emptyBody}
      </Alert>
    )
  }

  return <>{children}</>
}

