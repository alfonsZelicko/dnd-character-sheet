import { Grid2 as Grid } from '@mui/material';
import React, { memo } from 'react';
import { AbilityListView } from '../../components';

export const CharacterAbilityScores = memo(function CharacterAbilityScores() {
  return (
    <Grid
      container
      sx={{
        display: 'grid',
        gridTemplateColumns: { xs: 'repeat(3, auto)', md: 'repeat(2, minmax(0, 1fr))' },
        gridTemplateRows: { xs: 'repeat(2, auto)', md: 'repeat(3, auto)' },
        justifyContent: 'space-between',
        alignContent: 'space-between',
        flexGrow: 1,
        width: '100%',
        flexShrink: 0,
        gap: 1,
        height: '100%',
        paddingBottom: '50px',
      }}
    >
      <AbilityListView />
    </Grid>
  );
});
