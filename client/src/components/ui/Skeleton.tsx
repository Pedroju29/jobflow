
import type { ComponentPropsWithoutRef } from 'react'

import { cn } from '../../utils/classNames'

type SkeletonProps = ComponentPropsWithoutRef<'div'>

function Skeleton({
  className,
  ...props
}: SkeletonProps) {
  return (
    <div
      {...props}
      aria-hidden="true"
      className={cn(
        'animate-pulse rounded-md bg-slate-200',
        'motion-reduce:animate-none',
        className,
      )}
    />
  )
}

export default Skeleton
