import { Grid2 as Grid } from '@mui/material';
import { useAtom } from 'jotai';
import React, { memo } from 'react';
import { PrimitiveAtom } from 'jotai/vanilla/atom';
import { TextInput } from '../../components';
import {
  characterAgeAtom,
  characterAlignmentAtom,
  characterBackgroundAtom,
  characterFaithAtom,
  characterGenderAtom,
  characterHeightAtom,
  characterLanguagesAtom,
  characterSizeAtom,
  characterWeightAtom,
} from './atoms';

const CharacterTextField = memo(function CharacterTextField({
  atom,
  label,
}: {
  atom: PrimitiveAtom<string>;
  label: string;
}) {
  const [value, setValue] = useAtom(atom);
  return (
    <TextInput
      label={label}
      value={value}
      onChange={(event) => setValue(event.target.value)}
      sx={{ '& input': { fontWeight: 200, fontSize: '1rem' } }}
      inputProps={{ autoComplete: 'off' }}
    />
  );
});

export const CharacterIdentityFields = memo(function CharacterIdentityFields() {
  return (
    <Grid container spacing={1} sx={{ alignContent: 'space-between' }}>
      <Grid size={{ xs: 6, md: 4 }}>
        <CharacterTextField atom={characterBackgroundAtom} label="Background" />
      </Grid>
      <Grid size={{ xs: 6, md: 5 }}>
        <CharacterTextField atom={characterGenderAtom} label="Gender" />
      </Grid>
      <Grid size={{ xs: 4, md: 3 }}>
        <CharacterTextField atom={characterSizeAtom} label="Size" />
      </Grid>
      <Grid size={{ xs: 5, md: 5 }}>
        <CharacterTextField atom={characterAlignmentAtom} label="Alignment" />
      </Grid>
      <Grid size={{ xs: 3, md: 2 }}>
        <CharacterTextField atom={characterAgeAtom} label="Age" />
      </Grid>
      <Grid size={{ xs: 4, md: 2 }}>
        <CharacterTextField atom={characterHeightAtom} label="Height" />
      </Grid>
      <Grid size={{ xs: 3, md: 3 }}>
        <CharacterTextField atom={characterWeightAtom} label="Weight" />
      </Grid>
      <Grid size={{ xs: 5, md: 6 }}>
        <CharacterTextField atom={characterLanguagesAtom} label="Languages" />
      </Grid>
      <Grid size={{ xs: 12, md: 6 }}>
        <CharacterTextField atom={characterFaithAtom} label="Faith" />
      </Grid>
    </Grid>
  );
});
