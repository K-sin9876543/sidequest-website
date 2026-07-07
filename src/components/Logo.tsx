type LogoProps = {
  className?: string;
  withWordmark?: boolean;
};

export default function Logo({ className, withWordmark = true }: LogoProps) {
  return (
    <span className={`inline-flex items-center gap-2 ${className ?? ""}`}>
      <svg
        viewBox="0 0 64 64"
        width="32"
        height="32"
        fill="none"
        aria-hidden="true"
        className="shrink-0"
      >
        <circle cx="48" cy="14" r="6" fill="var(--color-sq-white)" opacity="0.9" />
        <path d="M2 50 L20 22 L30 38 L40 16 L62 50 Z" fill="none" stroke="var(--color-sq-white)" strokeWidth="2.5" strokeLinejoin="round" />
        <path d="M2 50 L62 50" stroke="var(--color-sq-white)" strokeWidth="2.5" />
        <path d="M40 16 L43 22 L37 22 Z" fill="var(--color-sq-white)" />
      </svg>
      {withWordmark && (
        <span className="font-display text-xl tracking-wide text-sq-white">SideQuest</span>
      )}
    </span>
  );
}
