import { ButtonProps, Grid2Props, GridSize, SxProps, TextFieldProps, TypographyProps } from '@mui/material';
import { ReactNode } from 'react';
import { TextFieldVariants } from '@mui/material/TextField/TextField';
import { IncDecButtonAddon } from './inc-dec-buttons/types';
import { Breakpoint } from '@mui/material/styles';
import { RestMode } from '../../rest-controls';
import { RestType } from '../../features/types';
import { GridDirection } from '@mui/material/Grid2/Grid2';

export type InputPlacement = 'left' | 'right';

export type InputWrapperProps = Omit<Pick<Grid2Props, 'size'>, 'label'> & {
  children?: ReactNode;
  NumberInputProps?: TextFieldProps;
  inputPlacement?: InputPlacement;
  ContainerProps?: Grid2Props;
};

export type NumberInputProps = Omit<TextFieldProps, 'variant'> & {
  showIncButtons?: boolean;
  variant?: TextFieldVariants;
} & IncDecButtonAddon;

export type ActionButtonType = 1 | -1;

export type NumberLabelInputProps = Pick<Grid2Props, 'size'> & {
  NumberInputProps?: NumberInputProps;
  StyledLabelProps?: TypographyProps;
  label: ReactNode;
  inputPlacement?: InputPlacement;
  incDecButtonType?: IncDecButtonAddon['incDecButtonType'];
  SliderProps?: IncDecButtonAddon['SliderProps'];
};

export type ResponsiveStyleValue<T> =
  | T
  | Array<T | null>
  | {
      [key in Breakpoint]?: T | null;
    };

export type RestControlsProps = {
  mode?: Extract<RestMode, 'local-controls' | 'global-controls'>;
  onRest?: (restType: RestType) => void;
  ButtonProps?: ButtonProps;
  direction?: ResponsiveStyleValue<GridDirection>;
  size?: ResponsiveStyleValue<GridSize>;
  wrapperSx?: SxProps;
};
