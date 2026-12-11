import SvgIcon from '@mui/material/SvgIcon';
import { SvgIconProps } from '@mui/material/SvgIcon/SvgIcon';
import React from 'react';

export function D8Icon(props: SvgIconProps) {
  return (
    <SvgIcon {...props} viewBox="0 0 24 24">
      <defs>
        <mask id="d8LinesMask">
          <rect width="24" height="24" fill="white" />
          <rect x="9" y="9.2" width="6" height="6.2" rx="1" fill="black" />
        </mask>
      </defs>

      <g mask="url(#d8LinesMask)">
        <polygon
          points="12,2 21,12 12,22 3,12"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinejoin="round"
        />
        <line x1="3" y1="12" x2="21" y2="12" stroke="currentColor" strokeWidth="1.35" />
        <polygon
          points="12,2 16.5,12 12,22 7.5,12"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.15"
          strokeLinejoin="round"
        />
      </g>

      <text
        x="12"
        y="14.2"
        textAnchor="middle"
        fill="currentColor"
        fontSize="6.4"
        fontWeight="700"
        fontFamily="sans-serif"
      >
        8
      </text>
    </SvgIcon>
  );
}
