import React from 'react';

interface IconProps {
  className?: string;
  size?: number;
}

/** Exact GitHub Octocat mark */
export const GitHubIcon: React.FC<IconProps> = ({ className = '', size = 18 }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="currentColor"
    className={className}
    aria-hidden="true"
  >
    <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" />
  </svg>
);

/** Exact dumbbell icon matching Material Icons fitness_center_rounded */
export const DumbbellNavIcon: React.FC<IconProps> = ({ className = '', size = 22 }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="currentColor"
    className={className}
    aria-hidden="true"
  >
    <path d="M20.57 14.86L22 13.43 20.57 12 17 15.57 8.43 7 12 3.43 10.57 2 9.14 3.43 7.71 2 5.57 4.14 4.14 2.71 2.71 4.14l1.43 1.43L2 7.71l1.43 1.43L2 10.57 3.43 12 7 8.43 15.57 17 12 20.57 13.43 22l1.43-1.43L16.29 22l2.14-2.14 1.43 1.43 1.43-1.43-1.43-1.43L22 16.29z" />
  </svg>
);

/** Translated directly from lib/widgets/running_shoe_icon.dart */
export const RunningShoeNavIcon: React.FC<IconProps> = ({ className = '', size = 22 }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 100 100"
    fill="none"
    className={className}
    aria-hidden="true"
  >
    <path
      d="M10 63 L14 34 Q18 30 24 36 Q33 44 41 34 L45 29 Q48 27 51 31 L67 47 Q87 50 92 59 Q94 64 88 65 L10 65 Z"
      fill="currentColor"
    />
    <path
      d="M8 70 L89 70 Q94 70 93 74 Q90 79 77 79 L13 79 Q7 79 8 70 Z"
      fill="currentColor"
    />
    <line
      x1="5"
      y1="50"
      x2="10"
      y2="50"
      stroke="currentColor"
      strokeOpacity="0.48"
      strokeWidth="6"
      strokeLinecap="round"
    />
    <line
      x1="2"
      y1="60"
      x2="7"
      y2="60"
      stroke="currentColor"
      strokeOpacity="0.48"
      strokeWidth="6"
      strokeLinecap="round"
    />
  </svg>
);

/** Translated directly from _MuscularManPainter in lib/screens/main_shell_page.dart */
export const MuscularManNavIcon: React.FC<IconProps> = ({ className = '', size = 22 }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 100 100"
    fill="currentColor"
    className={className}
    aria-hidden="true"
  >
    <circle cx="50" cy="21" r="11" />
    <path d="M42 35 Q34 35 28 39 Q23 32 18 36 L19 25 A4.5 4.5 0 0 0 10 25 L9 42 Q9 49 18 49 Q26 49 31 47 Q33 62 36 87 Q36 90 40 90 L60 90 Q64 90 64 87 Q67 62 69 47 Q74 49 82 49 Q91 49 91 42 L90 25 A4.5 4.5 0 0 0 81 25 L82 36 Q77 32 72 39 Q66 35 58 35 Z" />
  </svg>
);

/** Translated directly from _StockUpPainter in lib/screens/main_shell_page.dart */
export const StockUpNavIcon: React.FC<IconProps> = ({ className = '', size = 22 }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 100 100"
    fill="none"
    className={className}
    aria-hidden="true"
  >
    <path
      d="M10 74 L36 48 L54 62 L84 28"
      stroke="currentColor"
      strokeWidth="11.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M64 26 L88 24 L86 48"
      stroke="currentColor"
      strokeWidth="11.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

interface LiquidPillTabsProps {
  items: { id: string; label: string; icon?: React.ReactNode }[];
  activeIndex: number;
  onChange: (index: number) => void;
  frosted?: boolean;
  isDark?: boolean;
  accentColor?: string;
  compact?: boolean;
}

/**
 * Mirrors LiquidPillIndicator from lib/widgets/liquid_pill_indicator.dart:
 * smooth spring glide across segments with GPU-only transform.
 */
export const LiquidPillTabs: React.FC<LiquidPillTabsProps> = ({
  items,
  activeIndex,
  onChange,
  frosted = true,
  isDark = true,
  accentColor,
  compact = false,
}) => {
  const count = items.length;
  const pillStyle: React.CSSProperties = {
    width: `calc((100% - 8px) / ${count})`,
    transform: `translate3d(${activeIndex * 100}%, 0, 0)`,
    transition: 'transform 420ms cubic-bezier(0.28, 0.85, 0.28, 1.04)',
    backgroundColor: accentColor
      ? `${accentColor}${isDark ? '33' : '22'}`
      : isDark
        ? 'rgba(255,255,255,0.16)'
        : 'rgba(0,0,0,0.08)',
    borderColor: accentColor
      ? `${accentColor}4d`
      : isDark
        ? 'rgba(255,255,255,0.14)'
        : 'rgba(0,0,0,0.08)',
  };

  return (
    <div
      className={`relative grid rounded-full p-1 border transition-colors duration-200 ${
        frosted ? 'frosted-enabled' : ''
      } ${
        isDark
          ? frosted
            ? 'bg-[#1c1c1e]/75 border-white/15 shadow-[0_12px_32px_rgba(0,0,0,0.48)]'
            : 'bg-[#1c1c1e] border-white/12 shadow-[0_12px_32px_rgba(0,0,0,0.48)]'
          : frosted
            ? 'bg-white/80 border-black/10 shadow-[0_10px_28px_rgba(0,0,0,0.10)]'
            : 'bg-white border-black/10 shadow-[0_10px_28px_rgba(0,0,0,0.10)]'
      }`}
      style={{ gridTemplateColumns: `repeat(${count}, minmax(0, 1fr))` }}
      role="tablist"
    >
      <div
        aria-hidden="true"
        className="absolute top-1 bottom-1 left-1 rounded-full border pointer-events-none"
        style={pillStyle}
      />
      {items.map((item, idx) => {
        const isActive = idx === activeIndex;
        const activeTextColor = accentColor
          ? accentColor
          : isDark
            ? '#FFFFFF'
            : '#000000';
        const inactiveTextColor = isDark ? 'rgba(255,255,255,0.60)' : 'rgba(0,0,0,0.58)';

        return (
          <button
            key={item.id}
            type="button"
            role="tab"
            aria-selected={isActive}
            aria-label={item.label}
            title={item.label}
            onClick={() => onChange(idx)}
            className={`relative z-10 flex items-center justify-center gap-1.5 rounded-full cursor-pointer select-none transition-transform duration-200 active:scale-90 ${
              compact ? 'py-2.5 px-2 text-xs' : 'py-2.5 px-3 text-xs font-semibold'
            }`}
            style={{
              color: isActive ? activeTextColor : inactiveTextColor,
              transform: isActive ? 'scale(1.08)' : 'scale(1)',
            }}
          >
            {item.icon}
            {!compact && <span className="font-semibold">{item.label}</span>}
          </button>
        );
      })}
    </div>
  );
};
