const baseProps = {
  width: 20,
  height: 20,
  viewBox: '0 0 24 24',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.7,
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
  'aria-hidden': true,
  focusable: 'false',
}

export function LeafIcon(props) {
  return (
    <svg {...baseProps} {...props}>
      <path d="M20 4c-8 0-14 3.4-14 10a5 5 0 0 0 5 5c6.6 0 9-6 9-15Z" />
      <path d="M4 20c2.5-4.5 6-8 11-10" />
    </svg>
  )
}

export function BoltIcon(props) {
  return (
    <svg {...baseProps} {...props}>
      <path d="M13 2 4 14h6l-1 8 9-12h-6l1-8Z" />
    </svg>
  )
}

export function HatIcon(props) {
  return (
    <svg {...baseProps} {...props}>
      <path d="M6 13a5 5 0 0 1 1.2-3.3A4 4 0 0 1 12 4a4 4 0 0 1 4.8 5.7A5 5 0 0 1 18 13v2H6v-2Z" />
      <path d="M6 19h12" />
    </svg>
  )
}

export function FlameIcon(props) {
  return (
    <svg {...baseProps} {...props}>
      <path d="M12 3c1 4 5 5.6 5 10a5 5 0 0 1-10 0c0-2.2 1.2-3.6 2.2-4.6C10.4 7.2 11.2 5.2 12 3Z" />
      <path d="M12 20a2.4 2.4 0 0 0 2.4-2.4c0-1.6-1.2-2.4-2.4-4-1.2 1.6-2.4 2.4-2.4 4A2.4 2.4 0 0 0 12 20Z" />
    </svg>
  )
}

export function PinIcon(props) {
  return (
    <svg {...baseProps} {...props}>
      <path d="M12 21s7-5.6 7-11a7 7 0 1 0-14 0c0 5.4 7 11 7 11Z" />
      <circle cx="12" cy="10" r="2.5" />
    </svg>
  )
}

export function PhoneIcon(props) {
  return (
    <svg {...baseProps} {...props}>
      <path d="M5 3h3.2l1.6 4-2 1.4a12.4 12.4 0 0 0 7.8 7.8l1.4-2 4 1.6V19a2 2 0 0 1-2.2 2A16.8 16.8 0 0 1 3 5.2 2 2 0 0 1 5 3Z" />
    </svg>
  )
}

export function MailIcon(props) {
  return (
    <svg {...baseProps} {...props}>
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="m4 7 8 6 8-6" />
    </svg>
  )
}

export function ClockIcon(props) {
  return (
    <svg {...baseProps} {...props}>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7v5l3.2 2" />
    </svg>
  )
}

export function RouteIcon(props) {
  return (
    <svg {...baseProps} {...props}>
      <circle cx="6" cy="19" r="2.5" />
      <circle cx="18" cy="5" r="2.5" />
      <path d="M8.5 19h5a3.5 3.5 0 0 0 0-7h-3a3.5 3.5 0 0 1 0-7h5" />
    </svg>
  )
}

export function WalletIcon(props) {
  return (
    <svg {...baseProps} {...props}>
      <path d="M4 7.5A2.5 2.5 0 0 1 6.5 5H18v14H6.5A2.5 2.5 0 0 1 4 16.5v-9Z" />
      <path d="M4 8h14.5A1.5 1.5 0 0 1 20 9.5v5a1.5 1.5 0 0 1-1.5 1.5H4" />
      <circle cx="16" cy="12" r="1" fill="currentColor" stroke="none" />
    </svg>
  )
}

export function UsersIcon(props) {
  return (
    <svg {...baseProps} {...props}>
      <circle cx="9" cy="8" r="3.2" />
      <path d="M2.5 20c.5-3.6 2.9-5.5 6.5-5.5s6 1.9 6.5 5.5" />
      <path d="M16 5.2a3.2 3.2 0 0 1 0 5.6M17.5 14.8c2.2.6 3.6 2.4 4 5.2" />
    </svg>
  )
}

export function CartIcon(props) {
  return (
    <svg {...baseProps} {...props}>
      <path d="M3 4h2.2l2.1 10.2a1.6 1.6 0 0 0 1.6 1.3h7.8a1.6 1.6 0 0 0 1.6-1.2L20 8H6" />
      <circle cx="9.5" cy="19.5" r="1.3" fill="currentColor" stroke="none" />
      <circle cx="16.5" cy="19.5" r="1.3" fill="currentColor" stroke="none" />
    </svg>
  )
}

export function SearchIcon(props) {
  return (
    <svg {...baseProps} {...props}>
      <circle cx="11" cy="11" r="6.5" />
      <path d="m16 16 4.5 4.5" />
    </svg>
  )
}

export function UserIcon(props) {
  return (
    <svg {...baseProps} {...props}>
      <circle cx="12" cy="8" r="4" />
      <path d="M4.5 20.5c.6-4.1 3.6-6.3 7.5-6.3s6.9 2.2 7.5 6.3" />
    </svg>
  )
}

export function UpArrowIcon(props) {
  return (
    <svg {...baseProps} {...props}>
      <path d="M12 19V5" />
      <path d="m5.5 11.5 6.5-6.5 6.5 6.5" />
    </svg>
  )
}

const solidProps = {
  width: 20,
  height: 20,
  viewBox: '0 0 24 24',
  fill: 'currentColor',
  stroke: 'none',
  'aria-hidden': true,
  focusable: 'false',
}

export function VkIcon(props) {
  return (
    <svg {...solidProps} {...props}>
      <path d="M12.8 16.7c-5.1 0-8-3.5-8.1-9.3h2.5c.1 4.2 2 6 3.5 6.4V7.4h2.4v3.7c1.4-.2 2.9-1.7 3.4-3.7h2.4c-.4 2.5-2 4.1-3.1 4.8 1.1.5 2.9 1.9 3.6 4.5h-2.7c-.5-1.7-1.9-3-3.5-3.2v3.2h-.4Z" />
    </svg>
  )
}

export function TelegramIcon(props) {
  return (
    <svg {...solidProps} {...props}>
      <path d="M21 4.3 3.1 11.1c-.9.4-.9.9-.2 1.1l4.4 1.4 1.7 5c.2.6.4.8 1 .8.5 0 .8-.3 1.1-.6l2.1-2 4.4 3.2c.8.4 1.3.2 1.5-.7l2.8-13.4c.2-.9-.4-1.5-1.9-.6Zm-3.6 3.2-7.6 6.8-.3 3.2-1.2-3.6 9.1-6.4Z" />
    </svg>
  )
}

export function WhatsAppIcon(props) {
  return (
    <svg {...solidProps} {...props}>
      <path d="M12 3.4a8.5 8.5 0 0 0-7.3 12.8L3.5 20.6l4.5-1.2A8.5 8.5 0 1 0 12 3.4Zm0 1.7a6.8 6.8 0 0 1 5.7 10.5l-.2.3.7 2.6-2.7-.7-.3.2A6.8 6.8 0 1 1 12 5.1Zm-2.7 3.2c-.2 0-.5.1-.7.3-.3.3-.9.8-.9 1.9s.9 2.1 1 2.3c.1.2 1.8 2.7 4.2 3.7 2 .8 2.4.6 2.9.6.4 0 1.4-.6 1.6-1.2.2-.6.2-1 .1-1.1-.1-.1-.2-.2-.5-.3l-1.5-.7c-.2-.1-.4-.1-.5.1l-.7.9c-.1.2-.3.2-.5.1-.3-.1-1.2-.4-2.3-1.3-.8-.7-1.4-1.6-1.5-1.9-.1-.2 0-.4.1-.5l.4-.4c.1-.2.2-.3.3-.5 0-.2 0-.3-.1-.5l-.6-1.5c-.2-.4-.4-.4-.5-.4h-.3Z" />
    </svg>
  )
}

export function OkIcon(props) {
  return (
    <svg {...solidProps} {...props}>
      <path d="M12 3.5a4.3 4.3 0 1 0 0 8.6 4.3 4.3 0 0 0 0-8.6Zm0 2a2.3 2.3 0 1 1 0 4.6 2.3 2.3 0 0 1 0-4.6Zm-2.9 7.7 2 2-2.6 2.6 1.4 1.4 2.1-2.1 2.1 2.1 1.4-1.4-2.6-2.6 2-2-1.4-1.4-1.5 1.5-1.5-1.5-1.4 1.4Z" />
    </svg>
  )
}
