import SvgIcon from '@mui/material/SvgIcon';
import { SvgIconProps } from '@mui/material/SvgIcon/SvgIcon';
import React from 'react';

export function D10Icon(props: SvgIconProps) {
  return (
    <SvgIcon {...props} viewBox="0 0 24 24">
      <polygon
        points="12,2 20.5,10 12,22 3.5,10"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
      <polyline
        points="3.5,10 12,6.5 20.5,10"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.25"
        strokeLinejoin="round"
      />
      <line x1="12" y1="2" x2="12" y2="6.5" stroke="currentColor" strokeWidth="1.2" />
      <line x1="12" y1="16.2" x2="12" y2="22" stroke="currentColor" strokeWidth="1.2" />
      <text
        x="12"
        y="13.5"
        textAnchor="middle"
        fill="currentColor"
        fontSize="6"
        fontWeight="700"
        fontFamily="sans-serif"
      >
        10
      </text>
    </SvgIcon>
  );
}
