import React from 'react';
import Svg, { Path } from 'react-native-svg';

interface TabCornerProps {
  color?: string;
}

export const TabCorner: React.FC<TabCornerProps> = ({
  color = '#E9E6DF',
}) => {
  return (
    <Svg
      width={19}
      height={24}
      viewBox="0 0 19 24"
      fill="none"
    >
      <Path
        d="M0 0V24H19C11.8926 24 7.17407 22.5 4.5 14C1.82593 5.5 0.555786 0 0 0Z"
        fill={color}
      />
    </Svg>
  );
};
