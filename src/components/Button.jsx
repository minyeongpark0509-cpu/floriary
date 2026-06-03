import Spinner from './Spinner'

const variants = {
  primary:
    'bg-toss-surface-raised text-white hover:brightness-110 active:brightness-95',
  secondary:
    'bg-toss-surface-muted text-toss-primary shadow-toss hover:bg-toss-bg-page active:bg-gray-100',
  muted: 'bg-[#e5e8eb] text-toss-tertiary',
  ghost: 'bg-transparent text-toss-secondary hover:bg-black/5 active:bg-black/10',
}

export default function Button({
  children,
  variant = 'primary',
  loading = false,
  disabled = false,
  error = false,
  className = '',
  type = 'button',
  ...props
}) {
  const isDisabled = disabled || loading

  return (
    <button
      type={type}
      disabled={isDisabled}
      aria-busy={loading}
      aria-invalid={error || undefined}
      className={[
        'inline-flex items-center justify-center gap-toss-4 rounded-toss-sm px-toss-6 py-toss-5',
        'text-toss-sm font-semibold transition-[filter,opacity,background-color] duration-instant',
        'focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-toss-surface-raised',
        variants[variant],
        isDisabled &&
          (variant === 'muted'
            ? 'pointer-events-none'
            : 'pointer-events-none opacity-40'),
        error && 'ring-2 ring-red-500',
        className,
      ]
        .filter(Boolean)
        .join(' ')}
      {...props}
    >
      {loading && <Spinner size={18} />}
      {children}
    </button>
  )
}
