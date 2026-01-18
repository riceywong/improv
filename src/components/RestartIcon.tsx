import React from 'react';
import Svg, { Path } from 'react-native-svg';
import { theme } from '../theme';

interface RestartIconProps {
  size?: number;
  color?: string;
}

export const RestartIcon: React.FC<RestartIconProps> = ({
  size = 24,
  color = theme.colors.surface,
}) => {
  return (
    <Svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
    >
      <Path
        d="M12 4V0.5L7 5.5l5 5V7c2.76 0 5 2.24 5 5s-2.24 5-5 5-5-2.24-5-5H4c0 4.42 3.58 8 8 8s8-3.58 8-8-3.58-8-8-8z"
        fill={color}
        stroke={color}
        strokeWidth={0.3}
        strokeLinejoin="round"
      />
    </Svg>
  );
};
