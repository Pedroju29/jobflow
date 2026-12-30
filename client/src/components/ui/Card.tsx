
import type {
  ComponentPropsWithoutRef,
} from 'react'

import { cn } from '../../utils/classNames'

type CardProps = ComponentPropsWithoutRef<'div'>

function Card({
  className,
  children,
  ...props
}: CardProps) {
  return (
    <div
      {...props}
      className={cn(
        'min-w-0 rounded-card border border-border bg-surface shadow-card',
        className,
      )}
    >
      {children}
    </div>
  )
}

function CardHeader({
  className,
  children,
  ...props
}: CardProps) {
  return (
    <div
      {...props}
      className={cn(
        'flex flex-col gap-1.5 p-5 sm:p-6',
        className,
      )}
    >
      {children}
    </div>
  )
}

function CardTitle({
  className,
  children,
  ...props
}: ComponentPropsWithoutRef<'h2'>) {
  return (
    <h2
      {...props}
      className={cn(
        'text-lg font-semibold tracking-tight text-text-primary',
        className,
      )}
    >
      {children}
    </h2>
  )
}

function CardDescription({
  className,
  children,
  ...props
}: ComponentPropsWithoutRef<'p'>) {
  return (
    <p
      {...props}
      className={cn(
        'text-sm leading-relaxed text-text-secondary',
        className,
      )}
    >
      {children}
    </p>
  )
}

function CardContent({
  className,
  children,
  ...props
}: CardProps) {
  return (
    <div
      {...props}
      className={cn(
        'p-5 sm:p-6',
        className,
      )}
    >
      {children}
    </div>
  )
}

function CardFooter({
  className,
  children,
  ...props
}: CardProps) {
  return (
    <div
      {...props}
      className={cn(
        'flex flex-wrap items-center gap-3 border-t border-border p-5 sm:p-6',
        className,
      )}
    >
      {children}
    </div>
  )
}

export {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
  CardFooter,
}
