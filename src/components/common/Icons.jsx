/* Minimal inline SVG icons — zero external icon library dependency. */

const defaultProps = {
  width: 20,
  height: 20,
  viewBox: '0 0 24 24',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.4,
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
  'aria-hidden': true,
};

export function MapPinIcon(props) {
  return (
    <svg {...defaultProps} {...props}>
      <path d="M12 21s-7-5.6-7-11a7 7 0 1 1 14 0c0 5.4-7 11-7 11Z" />
      <circle cx="12" cy="10" r="2.5" />
    </svg>
  );
}

export function PhoneIcon(props) {
  return (
    <svg {...defaultProps} {...props}>
      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92Z" />
    </svg>
  );
}

export function MailIcon(props) {
  return (
    <svg {...defaultProps} {...props}>
      <rect x="2" y="4" width="20" height="16" rx="1.5" />
      <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
    </svg>
  );
}

export function InstagramIcon(props) {
  return (
    <svg {...defaultProps} {...props}>
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="0.8" fill="currentColor" stroke="none" />
    </svg>
  );
}

export function MenuIcon(props) {
  return (
    <svg {...defaultProps} {...props}>
      <line x1="3" y1="7" x2="21" y2="7" />
      <line x1="3" y1="12" x2="21" y2="12" />
      <line x1="3" y1="17" x2="21" y2="17" />
    </svg>
  );
}

export function SearchIcon(props) {
  return (
    <svg {...defaultProps} {...props}>
      <circle cx="11" cy="11" r="7" />
      <line x1="20" y1="20" x2="16.2" y2="16.2" />
    </svg>
  );
}

export function CloseIcon(props) {
  return (
    <svg {...defaultProps} {...props}>
      <line x1="18" y1="6" x2="6" y2="18" />
      <line x1="6" y1="6" x2="18" y2="18" />
    </svg>
  );
}

export function ArrowUpRightIcon(props) {
  return (
    <svg {...defaultProps} {...props}>
      <path d="M7 17 17 7" />
      <path d="M8 7h9v9" />
    </svg>
  );
}

export function ArrowUpIcon(props) {
  return (
    <svg {...defaultProps} strokeWidth={1.8} {...props}>
      <line x1="12" y1="19" x2="12" y2="5" />
      <polyline points="6 11 12 5 18 11" />
    </svg>
  );
}

export function ChevronLeftIcon(props) {
  return (
    <svg {...defaultProps} strokeWidth={1.8} {...props}>
      <polyline points="15 18 9 12 15 6" />
    </svg>
  );
}

export function ChevronRightIcon(props) {
  return (
    <svg {...defaultProps} strokeWidth={1.8} {...props}>
      <polyline points="9 18 15 12 9 6" />
    </svg>
  );
}

export function WhatsAppIcon({ width = 26, height = 26, ...props }) {
  return (
    <svg
      width={width}
      height={height}
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      {...props}
    >
      <path d="M12.04 2a9.94 9.94 0 0 0-8.5 15.1L2 22l5.05-1.48A9.95 9.95 0 1 0 12.04 2Zm0 18.2a8.2 8.2 0 0 1-4.18-1.15l-.3-.18-3.09.9.88-3.01-.2-.31a8.24 8.24 0 1 1 6.9 3.75Zm4.52-6.17c-.25-.12-1.47-.72-1.7-.8-.22-.09-.39-.13-.55.12-.17.25-.64.8-.78.97-.15.17-.29.19-.54.06a6.76 6.76 0 0 1-1.99-1.23 7.5 7.5 0 0 1-1.38-1.72c-.14-.25-.02-.38.1-.5.12-.12.25-.3.37-.44.13-.15.17-.25.25-.42.08-.17.04-.31-.02-.44-.06-.12-.55-1.33-.76-1.82-.2-.48-.4-.41-.55-.42h-.47c-.17 0-.43.06-.66.31-.23.25-.86.84-.86 2.05 0 1.21.88 2.38 1 2.54.13.17 1.74 2.66 4.21 3.73.59.25 1.05.4 1.4.52.59.19 1.13.16 1.56.1.48-.07 1.47-.6 1.68-1.18.2-.58.2-1.08.14-1.18-.06-.1-.22-.16-.47-.29Z" />
    </svg>
  );
}

/* Delicate symmetrical lotus motif for editorial section & hero dividers */
export function LotusOrnamentIcon({ width = 34, height = 20, ...props }) {
  return (
    <svg
      width={width}
      height={height}
      viewBox="0 0 40 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      {...props}
    >
      <path d="M20 3c-2.6 4.2-3.4 8.7 0 14 3.4-5.3 2.6-9.8 0-14Z" />
      <path d="M20 17c-4.5-1.2-8.2-4.8-9.5-9.5 4.4.8 7.6 3.5 9.5 9.5Z" />
      <path d="M20 17c4.5-1.2 8.2-4.8 9.5-9.5-4.4.8-7.6 3.5-9.5 9.5Z" />
      <path d="M16 17c-3.8.5-7.6-.8-10.5-3.8 2.8-.6 5.6.2 8.2 2" />
      <path d="M24 17c3.8.5 7.6-.8 10.5-3.8-2.8-.6-5.6.2-8.2 2" />
      <line x1="11" y1="20.5" x2="29" y2="20.5" />
    </svg>
  );
}

/* Delicate diamond-leaf motif inspired by classic Indian footer crests */
export function HeritageLeafIcon({ width = 34, height = 38, ...props }) {
  return (
    <svg
      width={width}
      height={height}
      viewBox="0 0 36 42"
      fill="currentColor"
      aria-hidden="true"
      {...props}
    >
      <circle cx="18" cy="5" r="2.1" />
      <circle cx="11.5" cy="8.5" r="1.9" />
      <circle cx="24.5" cy="8.5" r="1.9" />
      <circle cx="7" cy="14" r="1.7" />
      <circle cx="29" cy="14" r="1.7" />
      <ellipse cx="18" cy="14.5" rx="2.6" ry="5.5" />
      <path d="M16.5 23.5c-4.8-1-8.5-4.3-10.2-8.4 4.2.9 7.8 3.6 10.2 8.4Z" />
      <path d="M19.5 23.5c4.8-1 8.5-4.3 10.2-8.4-4.2.9-7.8 3.6-10.2 8.4Z" />
      <path d="M17.2 29.5c-3.8-1-6.5-3.4-7.8-6.4 3.4.8 6 2.9 7.8 6.4Z" />
      <path d="M18.8 29.5c3.8-1 6.5-3.4 7.8-6.4-3.4.8-6 2.9-7.8 6.4Z" />
      <path d="M18 31.5l-2.2 4.5 2.2 2 2.2-2-2.2-4.5Z" />
    </svg>
  );
}
