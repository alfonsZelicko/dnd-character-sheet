import { characterDescriptionAtom } from './atoms';
import React from 'react';
import { TextFieldProps } from '@mui/material';
import { TextFieldVariants } from '@mui/material/TextField/TextField';
import { Notes } from '../notes';
import { NoteProps } from '../notes/types';

export const SmallNotes = ({
  NoteWrapperProps,
  ...restProps
}: Omit<TextFieldProps, 'variant'> & { variant?: TextFieldVariants; NoteWrapperProps: NoteProps['WrapperProps'] }) => {
  return (
    <Notes
      rows={5}
      multiline
      {...restProps}
      WrapperProps={NoteWrapperProps}
      atom={characterDescriptionAtom}
      arrayIndex={0}
    />
  );
};
