import React from 'react';
import Svg, { Path } from 'react-native-svg';
import { theme } from '../theme';

interface PlayIconProps {
  size?: number;
  color?: string;
}

export const PlayIcon: React.FC<PlayIconProps> = ({
  size = 24,
  color = theme.colors.surface,
}) => {
  // Triangle pointing right for play icon
  const padding = size * 0.2;
  const leftX = padding + size * 0.05;
  const topY = padding;
  const bottomY = size - padding;
  const rightX = size - padding;
  const centerY = size / 2;

  return (
    <Svg
      width={size}
      height={size}
      viewBox={`0 0 ${size} ${size}`}
      fill="none"
    >
      <Path
        d={`M${leftX} ${topY} L${rightX} ${centerY} L${leftX} ${bottomY} Z`}
        fill={color}
      />
    </Svg>
  );
};
