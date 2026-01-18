import React from 'react';
import Svg, { Rect } from 'react-native-svg';
import { theme } from '../theme';

interface PauseIconProps {
  size?: number;
  color?: string;
}

export const PauseIcon: React.FC<PauseIconProps> = ({
  size = 24,
  color = theme.colors.surface,
}) => {
  // Two vertical rectangles for pause icon
  const barWidth = size * 0.18;
  const barHeight = size * 0.7;
  const gap = size * 0.15;
  const leftBarX = (size - barWidth * 2 - gap) / 2;
  const rightBarX = leftBarX + barWidth + gap;
  const barY = (size - barHeight) / 2;

  return (
    <Svg
      width={size}
      height={size}
      viewBox={`0 0 ${size} ${size}`}
      fill="none"
    >
      <Rect
        x={leftBarX}
        y={barY}
        width={barWidth}
        height={barHeight}
        fill={color}
      />
      <Rect
        x={rightBarX}
        y={barY}
        width={barWidth}
        height={barHeight}
        fill={color}
      />
    </Svg>
  );
};
