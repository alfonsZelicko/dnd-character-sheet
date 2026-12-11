import { Grid2 as Grid, Paper } from '@mui/material';
import { useAtom } from 'jotai';
import React from 'react';
import { Notes } from '../notes';
import { ComponentLabel, NumberLabelInput, StyledPaper } from '../shared';
import { NumberInputProps } from '../shared/number-input/types';
import { CopperCoinsAtom, GoldCoinsAtom, PlatinumCoinsAtom, SilverCoinsAtom, ValuablesAtom } from './atoms';

export const GoldCoins = (props: NumberInputProps) => {
  const [gold, setGold] = useAtom(GoldCoinsAtom);

  return (
    <NumberLabelInput
      label={'Gold coins'}
      NumberInputProps={{
        ...props,
        sx: { width: '80px' },
        value: gold,
        onChange: (e) => setGold(+e.target.value),
      }}
    />
  );
};

export const SilverCoins = () => {
  const [silver, setSilver] = useAtom(SilverCoinsAtom);

  return (
    <NumberLabelInput
      label={'Silver coins'}
      NumberInputProps={{
        sx: { width: '80px' },
        value: silver,
        onChange: (e) => setSilver(+e.target.value),
      }}
    />
  );
};
export const PlatinumCoins = () => {
  const [platinum, setPlatinum] = useAtom(PlatinumCoinsAtom);

  return (
    <NumberLabelInput
      label={'Platinum coins'}
      NumberInputProps={{
        sx: { width: '80px' },
        value: platinum,
        onChange: (e) => setPlatinum(+e.target.value),
      }}
    />
  );
};

export const CopperCoins = () => {
  const [copper, setCopper] = useAtom(CopperCoinsAtom);

  return (
    <NumberLabelInput
      label={'Copper coins'}
      NumberInputProps={{
        sx: { width: '80px' },
        value: copper,
        onChange: (e) => setCopper(+e.target.value),
      }}
    />
  );
};

export const Valuables = () => (
  <Notes
    atom={ValuablesAtom}
    placeholder="Valuables & possessions"
    WrapperProps={{ sx: { flex: 1, height: '100%' }, component: StyledPaper }}
  />
);

export const Coins = () => {
  return (
    <Grid container flexDirection={'row'} component={Paper} sx={{ p: 1 }}>
      <Grid container size={12} spacing={1}>
        {/*<Grid*/}
        {/*  size={{ xs: 6, md: 3 }}*/}
        {/*  sx={{*/}
        {/*    '@media (orientation: portrait) and (min-width: 900px)': {*/}
        {/*      flexBasis: '100%',*/}
        {/*      maxWidth: '100%',*/}
        {/*    },*/}
        {/*  }}*/}
        {/*>*/}
        {/*  <PlatinumCoins />*/}
        {/*</Grid>*/}
        <Grid
          size={{ xs: 6, md: 4 }}
          sx={{
            '@media (orientation: portrait) and (min-width: 900px)': {
              flexBasis: '100%',
              maxWidth: '100%',
            },
          }}
        >
          <GoldCoins />
        </Grid>
        <Grid
          size={{ xs: 6, md: 4 }}
          sx={{
            '@media (orientation: portrait) and (min-width: 900px)': {
              flexBasis: '100%',
              maxWidth: '100%',
            },
          }}
        >
          <SilverCoins />
        </Grid>
        <Grid
          size={{ xs: 6, md: 4 }}
          sx={{
            '@media (orientation: portrait) and (min-width: 900px)': {
              flexBasis: '100%',
              maxWidth: '100%',
            },
          }}
        >
          <CopperCoins />
        </Grid>
        <Grid size={{ xs: 12 }}>
          <Valuables />
        </Grid>
      </Grid>
      <Grid size={12}>
        <ComponentLabel>Money</ComponentLabel>
      </Grid>
    </Grid>
  );
};
