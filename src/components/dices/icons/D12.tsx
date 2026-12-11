import SvgIcon from '@mui/material/SvgIcon';
import { SvgIconProps } from '@mui/material/SvgIcon/SvgIcon';
import React from 'react';

export function D12Icon(props: SvgIconProps) {
  return (
    <SvgIcon {...props} viewBox="0 0 24 24">
      <defs>
        <mask id="d12LinesMask">
          <rect width="24" height="24" fill="white" />
          <rect x="9" y="8.2" width="6" height="6.2" rx="1" fill="black" />
        </mask>
      </defs>

      <g mask="url(#d12LinesMask)">
        <polygon
          points="12,2 21,7.2 21,16.8 12,22 3,16.8 3,7.2"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinejoin="round"
        />
        <polygon
          points="12,6.2 16.5,9.5 14.8,14.8 9.2,14.8 7.5,9.5"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.25"
          strokeLinejoin="round"
        />
        <line x1="12" y1="2" x2="12" y2="6.2" stroke="currentColor" strokeWidth="1.2" />
        <line x1="21" y1="7.2" x2="16.5" y2="9.5" stroke="currentColor" strokeWidth="1.2" />
        <line x1="21" y1="16.8" x2="14.8" y2="14.8" stroke="currentColor" strokeWidth="1.2" />
        <line x1="12" y1="22" x2="12" y2="14.8" stroke="currentColor" strokeWidth="1.2" />
        <line x1="3" y1="16.8" x2="9.2" y2="14.8" stroke="currentColor" strokeWidth="1.2" />
        <line x1="3" y1="7.2" x2="7.5" y2="9.5" stroke="currentColor" strokeWidth="1.2" />
      </g>

      <text
        x="12"
        y="13.2"
        textAnchor="middle"
        fill="currentColor"
        fontSize="6"
        fontWeight="700"
        fontFamily="sans-serif"
      >
        12
      </text>
    </SvgIcon>
  );
}
