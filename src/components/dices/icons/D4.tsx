import SvgIcon from '@mui/material/SvgIcon';
import { SvgIconProps } from '@mui/material/SvgIcon/SvgIcon';
import React from 'react';

export function D4Icon(props: SvgIconProps) {
  return (
    <SvgIcon {...props} viewBox="0 0 24 24">
      <defs>
        <mask id="diceLinesMask">
          <rect width="24" height="24" fill="white" />
          <rect x="9.4" y="9.5" width="6" height="6.2" fill="black" />
        </mask>
      </defs>

      <g mask="url(#diceLinesMask)">
        <polygon
          points="12,2.5 21.5,19.5 2.5,19.5"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinejoin="round"
        />

        <polyline
          points="12,2.5 12,14.2 2.5,19.5"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.25"
          strokeLinejoin="round"
        />

        <line x1="12" y1="14.2" x2="21.5" y2="19.5" stroke="currentColor" strokeWidth="1.25" />
      </g>

      <text
        x="12.4"
        y="14.8"
        textAnchor="middle"
        fill="currentColor"
        fontSize="6.2"
        fontWeight="700"
        fontFamily="sans-serif"
      >
        4
      </text>
    </SvgIcon>
  );
}
