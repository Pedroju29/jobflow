
import type {
  ComponentPropsWithoutRef,
  ReactNode,
} from 'react'

import { LoaderCircle } from 'lucide-react'

import { cn } from '../../utils/classNames'

type ButtonVariant =
  | 'primary'
  | 'secondary'
  | 'danger'
  | 'ghost'

type ButtonSize = 'sm' | 'md' | 'lg'

interface ButtonProps
  extends ComponentPropsWithoutRef<'button'> {
  variant?: ButtonVariant
  size?: ButtonSize
  isLoading?: boolean
  leftIcon?: ReactNode
  rightIcon?: ReactNode
}

const VARIANT_STYLES: Record<ButtonVariant, string> = {
  primary:
    'bg-primary text-white hover:bg-primary-hover',

  secondary:
    'border border-border bg-surface text-text-secondary hover:bg-background hover:text-text-primary',

  danger:
    'bg-danger text-white hover:bg-red-700',

  ghost:
    'text-text-secondary hover:bg-background hover:text-text-primary',
}

const SIZE_STYLES: Record<ButtonSize, string> = {
  sm: 'min-h-8 px-3 py-1.5 text-xs',
  md: 'min-h-10 px-4 py-2 text-sm',
  lg: 'min-h-12 px-5 py-3 text-base',
}

function Button({
  children,
  variant = 'primary',
  size = 'md',
  isLoading = false,
  leftIcon,
  rightIcon,
  disabled,
  className,
  type = 'button',
  ...props
}: ButtonProps) {
  return (
    <button
      {...props}
      type={type}
      disabled={disabled || isLoading}
      aria-busy={isLoading || undefined}
      className={cn(
        'inline-flex items-center justify-center gap-2 rounded-button font-medium transition-colors duration-150',
        'disabled:cursor-not-allowed disabled:opacity-50',
        'motion-reduce:transition-none',
        VARIANT_STYLES[variant],
        SIZE_STYLES[size],
        className,
      )}
    >
      {isLoading ? (
        <LoaderCircle
          size={18}
          className="shrink-0 animate-spin motion-reduce:animate-none"
          aria-hidden="true"
        />
      ) : (
        leftIcon
      )}

      {children}

      {!isLoading && rightIcon}
    </button>
  )
}

export default Button
