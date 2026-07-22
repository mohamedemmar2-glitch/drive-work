import type { HTMLAttributes } from 'react'
import { cn } from '@/lib/utils'

export function Badge({
  className,
  variant = 'default',
  ...props
}: HTMLAttributes<HTMLDivElement> & {
  variant?: 'default' | 'success' | 'muted' | 'outline' | 'primary'
}) {
  return (
    <div
      className={cn(
        'inline-flex items-center rounded-md px-2.5 py-0.5 text-xs font-semibold transition-colors',
        variant === 'default' && 'bg-white/10 text-text',
        variant === 'primary' && 'bg-primary/20 text-primary-glow',
        variant === 'success' && 'bg-success/20 text-success-glow',
        variant === 'muted' && 'bg-muted/30 text-muted-fg',
        variant === 'outline' && 'border border-border text-text-secondary',
        className,
      )}
      {...props}
    />
  )
}
