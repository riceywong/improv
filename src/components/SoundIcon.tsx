import React from 'react';
import Svg, { Path } from 'react-native-svg';
import { theme } from '../theme';

interface SoundIconProps {
  size?: number;
  color?: string;
  muted?: boolean;
}

export const SoundIcon: React.FC<SoundIconProps> = ({
  size = 24,
  color = theme.colors.text,
  muted = false,
}) => {
  if (muted) {
    // Sound off icon
    return (
      <Svg
        width={size}
        height={size}
        viewBox="0 -960 960 960"
        fill="none"
      >
        <Path
          d="m616-320-56-56 104-104-104-104 56-56 104 104 104-104 56 56-104 104 104 104-56 56-104-104-104 104Zm-496-40v-240h160l200-200v640L280-360H120Zm280-246-86 86H200v80h114l86 86v-252ZM300-480Z"
          fill={color}
        />
      </Svg>
    );
  } else {
    // Sound on icon
    return (
      <Svg
        width={size}
        height={size}
        viewBox="0 -960 960 960"
        fill="none"
      >
        <Path
          d="M640-440v-80h160v80H640Zm48 280-128-96 48-64 128 96-48 64Zm-80-480-48-64 128-96 48 64-128 96ZM120-360v-240h160l200-200v640L280-360H120Zm280-246-86 86H200v80h114l86 86v-252ZM300-480Z"
          fill={color}
        />
      </Svg>
    );
  }
};
