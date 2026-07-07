export default function AnimatedLogo({ className }: { className?: string }) {
  return (
    <div className={`flex flex-col items-center ${className ?? ""}`}>
      <svg viewBox="0 0 200 140" width="180" height="126" aria-hidden="true">
        <circle className="sq-moon" cx="148" cy="34" r="14" fill="var(--color-sq-white)" opacity="0.85" />
        <circle className="sq-star" cx="178" cy="16" r="2.5" fill="var(--color-sq-white)" />
        <circle className="sq-star" cx="40" cy="22" r="1.8" fill="var(--color-sq-white)" />
        <polygon
          className="sq-mountain-back"
          points="10,120 70,40 110,90 150,30 195,120"
          fill="none"
          stroke="var(--color-sq-silver)"
          strokeWidth="2"
          strokeLinejoin="round"
        />
        <polygon
          className="sq-mountain-front"
          points="0,120 50,60 80,95 130,50 200,120"
          fill="none"
          stroke="var(--color-sq-white)"
          strokeWidth="3"
          strokeLinejoin="round"
        />
        <line x1="0" y1="120" x2="200" y2="120" stroke="var(--color-sq-white)" strokeWidth="3" />
      </svg>
      <span className="sq-wordmark mt-2 font-display text-4xl text-sq-white sm:text-5xl">SideQuest</span>
    </div>
  );
}
