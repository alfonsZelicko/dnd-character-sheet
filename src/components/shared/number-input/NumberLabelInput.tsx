import React from 'react';
import { NumberInputWrapper } from './NumberInputWrapper';
import { InputPlacement, NumberLabelInputProps } from './types';
import { StyledLabel } from '../text-input';
import { dottedBorder, MainContentColor, mergeSx } from '../../../utils';
import { SxProps, Theme } from '@mui/material';

const getPlacementSx = (inputPlacement: InputPlacement): SxProps<Theme> => {
  return inputPlacement === 'left'
    ? {
        borderRadius: '0 4px  4px 0',
        borderLeft: 'none',
        display: 'block',
      }
    : { borderRadius: '4px 0 0 4px', borderRight: 'none', flexGrow: 1 };
};

export const NumberLabelInput = ({
  NumberInputProps,
  StyledLabelProps,
  label,
  size,
  inputPlacement = 'left',
  ...restProps
}: NumberLabelInputProps) => (
  <NumberInputWrapper size={size} inputPlacement={inputPlacement} NumberInputProps={NumberInputProps} {...restProps}>
    <StyledLabel
      variant="body1"
      {...StyledLabelProps}
      sx={mergeSx(
        getPlacementSx(inputPlacement),
        {
          textAlign: inputPlacement,
          border: dottedBorder,
          height: '3rem',
          padding: '6px',
          alignContent: 'center',
          backgroundColor: MainContentColor,
        },
        StyledLabelProps?.sx || {}
      )}
    >
      {label}
    </StyledLabel>
  </NumberInputWrapper>
);
