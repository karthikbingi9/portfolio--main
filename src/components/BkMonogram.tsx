interface BkMonogramProps {
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

/**
 * Custom geometric BK personal monogram crafted with balanced architectural strokes
 * for navigation, footer, and hero brand identity.
 */
export function BkMonogram({ size = 'sm', className = '' }: BkMonogramProps) {
  const dims =
    size === 'lg' ? 'w-24 h-24' : size === 'md' ? 'w-11 h-11' : 'w-9 h-9';

  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`${dims} ${className}`}
      aria-hidden="true"
    >
      <rect
        x="2"
        y="2"
        width="60"
        height="60"
        rx="16"
        className="fill-zinc-950 dark:fill-zinc-100"
      />
      <rect
        x="3"
        y="3"
        width="58"
        height="58"
        rx="15"
        stroke="currentColor"
        strokeOpacity="0.22"
        strokeWidth="1.25"
        className="text-white dark:text-zinc-950"
      />
      {/* Letter B */}
      <path
        d="M15.5 18.5H26.2C29.9 18.5 32.4 20.5 32.4 23.7C32.4 26.0 31.0 27.7 28.9 28.4C31.5 29.1 33.2 31.1 33.2 33.9C33.2 37.6 30.3 40.0 26.1 40.0H15.5V18.5ZM20.0 22.1V26.9H25.2C26.9 26.9 27.9 26.0 27.9 24.5C27.9 23.0 26.9 22.1 25.2 22.1H20.0ZM20.0 30.4V36.3H25.7C27.5 36.3 28.7 35.3 28.7 33.4C28.7 31.4 27.5 30.4 25.7 30.4H20.0Z"
        className="fill-white dark:fill-zinc-950"
      />
      {/* Letter K */}
      <path
        d="M36.8 18.5H41.3V27.6L48.5 18.5H53.8L45.6 28.5L54.4 40.0H48.9L42.5 31.3L41.3 32.7V40.0H36.8V18.5Z"
        className="fill-white dark:fill-zinc-950"
      />
      {/* Subtle architectural baseline accent */}
      <line
        x1="15.5"
        y1="45.5"
        x2="48.5"
        y2="45.5"
        stroke="currentColor"
        strokeOpacity="0.32"
        strokeWidth="1.5"
        strokeLinecap="round"
        className="text-white dark:text-zinc-950"
      />
    </svg>
  );
}
