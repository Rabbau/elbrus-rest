import type { SVGProps } from 'react'

type IconProps = SVGProps<SVGSVGElement>

const base = (props: IconProps): IconProps => ({
  width: 20,
  height: 20,
  viewBox: '0 0 24 24',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.8,
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
  'aria-hidden': true,
  ...props,
})

export const CartIcon = (props: IconProps) => (
  <svg {...base(props)}>
    <path d="M3 4h2l2.4 11.2a1 1 0 0 0 1 .8h8.9a1 1 0 0 0 1-.8L20 8H6" />
    <circle cx="9.5" cy="19.5" r="1.2" />
    <circle cx="17" cy="19.5" r="1.2" />
  </svg>
)

export const PinIcon = (props: IconProps) => (
  <svg {...base(props)}>
    <path d="M12 21s7-5.6 7-11a7 7 0 1 0-14 0c0 5.4 7 11 7 11Z" />
    <circle cx="12" cy="10" r="2.5" />
  </svg>
)

export const PhoneIcon = (props: IconProps) => (
  <svg {...base(props)}>
    <path d="M5 3h3.2l1.6 4-2 1.4a12.4 12.4 0 0 0 7.8 7.8l1.4-2 4 1.6V19a2 2 0 0 1-2.2 2A16.8 16.8 0 0 1 3 5.2 2 2 0 0 1 5 3Z" />
  </svg>
)

export const MailIcon = (props: IconProps) => (
  <svg {...base(props)}>
    <rect x="3" y="5" width="18" height="14" rx="2" />
    <path d="m4 7 8 6 8-6" />
  </svg>
)

export const MinusIcon = (props: IconProps) => (
  <svg {...base(props)}>
    <path d="M5 12h14" />
  </svg>
)

export const PlusIcon = (props: IconProps) => (
  <svg {...base(props)}>
    <path d="M12 5v14M5 12h14" />
  </svg>
)

export const CloseIcon = (props: IconProps) => (
  <svg {...base(props)}>
    <path d="m6 6 12 12M18 6 6 18" />
  </svg>
)

export const LeafIcon = (props: IconProps) => (
  <svg {...base(props)}>
    <path d="M20 4c-8 0-14 3.4-14 10a5 5 0 0 0 5 5c6.6 0 9-6 9-15Z" />
    <path d="M4 20c2.5-4.5 6-8 11-10" />
  </svg>
)

export const BoltIcon = (props: IconProps) => (
  <svg {...base(props)}>
    <path d="M13 2 4 14h6l-1 8 9-12h-6l1-8Z" />
  </svg>
)

export const HatIcon = (props: IconProps) => (
  <svg {...base(props)}>
    <path d="M6 13a5 5 0 0 1 1.2-3.3A4 4 0 0 1 12 4a4 4 0 0 1 4.8 5.7A5 5 0 0 1 18 13v2H6v-2Z" />
    <path d="M6 19h12" />
  </svg>
)

export const FlameIcon = (props: IconProps) => (
  <svg {...base(props)}>
    <path d="M12 3c1 4 5 5.6 5 10a5 5 0 0 1-10 0c0-2.2 1.2-3.6 2.2-4.6C10.4 7.2 11.2 5.2 12 3Z" />
    <path d="M12 20a2.4 2.4 0 0 0 2.4-2.4c0-1.6-1.2-2.4-2.4-4-1.2 1.6-2.4 2.4-2.4 4A2.4 2.4 0 0 0 12 20Z" />
  </svg>
)

export const VkIcon = (props: IconProps) => (
  <svg {...base(props)}>
    <path d="M4 8c.4 4 2.8 7 6.6 7v-3c1.4.1 3 1.2 3.6 3H17c-.4-2.3-2-3.8-3-4.4 1-.7 2.4-2 2.8-3.6h-2.6c-.5 1.3-1.6 2.7-2.6 2.8V7H9.8v3.2C8.6 10 7.2 8.6 6.6 7H4Z" />
  </svg>
)

export const TgIcon = (props: IconProps) => (
  <svg {...base(props)}>
    <path d="m21 4-3 15-6-4-3 3 .4-4.6L18.6 7 8 12.4 3 10.5 21 4Z" />
  </svg>
)

export const WhatsAppIcon = (props: IconProps) => (
  <svg {...base(props)}>
    <path d="M4 20l1.3-4A8 8 0 1 1 8 18.7L4 20Z" />
    <path d="M9 8.8c0 3 2.2 5.2 5.2 5.2.6 0 1.3-.7 1-1.3l-1.4-.7-.9.8c-.9-.4-1.7-1.2-2.1-2.1l.8-.9-.7-1.4c-.5-.3-1.9-.1-1.9.4Z" />
  </svg>
)

export const OkIcon = (props: IconProps) => (
  <svg {...base(props)}>
    <circle cx="12" cy="8" r="3" />
    <path d="M6.5 13.5c3 2.8 8 2.8 11 0M8.5 17l2 3M15.5 18l-2 2" />
  </svg>
)
