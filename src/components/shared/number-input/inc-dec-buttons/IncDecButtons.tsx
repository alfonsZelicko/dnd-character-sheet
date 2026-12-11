import { Popover } from '@mui/material';
import Slider from '@mui/material/Slider';
import { useAtomValue } from 'jotai';
import React from 'react';
import { mergeSx } from '../../../../utils';
import { ShowIncDecButtonsAtom } from './atoms';
import { Buttons } from './Buttons';
import { WrapperPaperSx } from './styles';
import { IncDecButtonsProps, WrapperProps } from './types';

export const Wrapper = ({ children, anchorEl, setAnchorEl, sx = {} }: WrapperProps) => {
  const showIncDecButtons = useAtomValue(ShowIncDecButtonsAtom);

  return (
    <Popover
      open={showIncDecButtons && Boolean(anchorEl)}
      anchorEl={anchorEl}
      onClose={() => setAnchorEl(null)}
      anchorOrigin={{
        vertical: 'center',
        horizontal: 'right',
      }}
      transformOrigin={{
        vertical: 'center',
        horizontal: 'left',
      }}
      disableAutoFocus
      disableEnforceFocus
      disableRestoreFocus
      slotProps={{
        paper: {
          className: 'popover-content',
          sx: mergeSx(WrapperPaperSx, sx),
        },
      }}
    >
      {children}
    </Popover>
  );
};

export const IncrementDecrementButtons = ({
  incDecButtonType,
  SliderProps,
  callAction,
  ...wrapperProps
}: IncDecButtonsProps) => {
  const isSlider = incDecButtonType === 'slider';
  const content = isSlider ? <Slider {...SliderProps} orientation="vertical" /> : <Buttons callAction={callAction} />;

  return (
    <Wrapper {...wrapperProps} sx={isSlider ? { height: 150, overflow: 'visible' } : undefined}>
      {content}
    </Wrapper>
  );
};
