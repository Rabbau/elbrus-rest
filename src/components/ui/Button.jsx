const VARIANTS = {
  primary: 'btn btn--primary',
  secondary: 'btn btn--secondary',
  outline: 'btn btn--outline',
  ghost: 'btn btn--ghost',
}

const SIZES = {
  sm: 'btn--sm',
  md: '',
  lg: 'btn--lg',
}

export function Button({
  variant = 'primary',
  size = 'md',
  block = false,
  className = '',
  type = 'button',
  ...props
}) {
  const classes = [VARIANTS[variant] ?? VARIANTS.primary, SIZES[size] ?? '', block ? 'btn--block' : '', className]
    .filter(Boolean)
    .join(' ')

  return <button type={type} className={classes} {...props} />
}
