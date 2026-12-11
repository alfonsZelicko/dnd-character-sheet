import SvgIcon, { SvgIconProps } from '@mui/material/SvgIcon';
import React, { useId } from 'react';

export function D20Icon(props: SvgIconProps) {
  const maskId = useId().replace(/:/g, '');

  return (
    <SvgIcon {...props} viewBox="0 0 24 24">
      <defs>
        <mask id={maskId}>
          <rect width="24" height="24" fill="white" />
          <rect x="8.5" y="7" width="7" height="6.5" rx="1" fill="black" />
        </mask>
      </defs>

      <g mask={`url(#${maskId})`}>
        <polygon
          points="12,2 21,7.2 21,16.8 12,22 3,16.8 3,7.2"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinejoin="round"
        />
        <polygon
          points="12,6.5 16.8,14.8 7.2,14.8"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.3"
          strokeLinejoin="round"
        />
        <polyline points="12,2 12,6.5" fill="none" stroke="currentColor" strokeWidth="1.2" />
        <polyline
          points="21,7.2 16.8,14.8 21,16.8"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.2"
          strokeLinejoin="round"
        />
        <polyline
          points="3,7.2 7.2,14.8 3,16.8"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.2"
          strokeLinejoin="round"
        />
        <polyline
          points="7.2,14.8 12,22 16.8,14.8"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.2"
          strokeLinejoin="round"
        />
      </g>

      <text
        x="12"
        y="13.3"
        textAnchor="middle"
        fill="currentColor"
        fontSize="6.4"
        fontWeight="700"
        fontFamily="sans-serif"
      >
        20
      </text>
    </SvgIcon>
  );
}
