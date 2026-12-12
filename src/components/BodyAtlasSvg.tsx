import React from 'react';
import { BODY_ANATOMY_DATA } from '../data/bodyAnatomyPaths';

interface BodyAtlasSvgProps {
  sex: 'male' | 'female';
  side: 'front' | 'back';
  selectedMuscleId: string;
  onSelectMuscle?: (id: string) => void;
  isDark?: boolean;
  accentColor?: string;
  className?: string;
}

/**
 * Renders the genuine 768x1024 sculpted anatomical diagrams extracted directly
 * from My Workouts v2.5.2 (lib/widgets/body_anatomy_map.dart).
 */
export const BodyAtlasSvg: React.FC<BodyAtlasSvgProps> = ({
  sex,
  side,
  selectedMuscleId,
  onSelectMuscle,
  isDark = true,
  accentColor = '#E8F54F',
  className = 'h-full w-auto',
}) => {
  const key = `${sex}_${side}` as const;
  const geometry = BODY_ANATOMY_DATA[key];

  return (
    <svg
      viewBox="0 0 768 1024"
      className={className}
      role="img"
      aria-label={`${sex} ${side} anatomical muscle diagram`}
    >
      {/* Subtle Outer Halo & Human Silhouette matching _BodyAnatomyPainter */}
      <path
        d={geometry.silhouette}
        fill="none"
        stroke={isDark ? 'rgba(255,255,255,0.16)' : 'rgba(9,9,11,0.14)'}
        strokeWidth="12"
        strokeLinejoin="round"
      />
      <path
        d={geometry.silhouette}
        fill={isDark ? '#070709' : '#141418'}
        stroke={isDark ? 'rgba(244,244,245,0.52)' : '#232329'}
        strokeWidth="3.5"
        strokeLinejoin="round"
      />

      {/* Individual Sculpted Muscle Bellies */}
      {geometry.zones.map((zone) => {
        const isSelected = zone.id === selectedMuscleId;
        return (
          <g
            key={zone.id}
            onClick={onSelectMuscle ? () => onSelectMuscle(zone.id) : undefined}
            className={onSelectMuscle ? 'cursor-pointer' : undefined}
          >
            {onSelectMuscle && <title>{zone.displayName}</title>}
            {zone.paths.map((d, idx) => (
              <path
                key={idx}
                d={d}
                fill={isSelected ? accentColor : '#F3F0EE'}
                fillOpacity={isSelected ? 1 : 0.9}
                stroke={isSelected ? '#141418' : isDark ? 'rgba(24,24,28,0.65)' : 'rgba(9,9,11,0.45)'}
                strokeWidth={isSelected ? '3' : '1.6'}
                strokeLinejoin="round"
              />
            ))}
          </g>
        );
      })}
    </svg>
  );
};
