import { Box, BoxProps, Paper } from '@mui/material';
import React, { memo, useId } from 'react';
import { PrimitiveAtom } from 'jotai/vanilla/atom';
import { Notes } from '../../components/notes';
import { characterDescriptionAtom, ComponentLabel } from '../../components';

type TextAtom = PrimitiveAtom<string> | typeof characterDescriptionAtom;

export const CharacterTextSection = memo(function CharacterTextSection({
  title,
  placeholder,
  atom,
  rows = 5,
  arrayIndex,
  WrapperProps = {},
}: {
  title: string;
  placeholder: string;
  atom: TextAtom;
  rows?: number;
  arrayIndex?: number;
  WrapperProps?: BoxProps;
}) {
  const headingId = useId();
  const editor =
    arrayIndex === undefined ? (
      <Notes
        atom={atom as PrimitiveAtom<string>}
        rows={rows}
        placeholder={placeholder}
        aria-labelledby={headingId}
        WrapperProps={{
          component: 'div',
        }}
      />
    ) : (
      <Notes
        atom={atom as typeof characterDescriptionAtom}
        arrayIndex={arrayIndex}
        rows={rows}
        placeholder={placeholder}
        aria-labelledby={headingId}
        WrapperProps={{
          component: 'div',
        }}
      />
    );

  return (
    <Box
      component={Paper}
      sx={{ display: 'flex', flexDirection: 'column', gap: 0.5, height: '100%', p: 1 }}
      {...WrapperProps}
    >
      <ComponentLabel id={headingId} sx={{ display: 'block !important' }}>
        {title}
      </ComponentLabel>
      {editor}
    </Box>
  );
});
