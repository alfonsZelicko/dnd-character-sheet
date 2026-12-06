import React, { memo } from 'react';
import { Button, ButtonProps, Grid2 as Grid, Tooltip } from '@mui/material';
import { getRestTypeAbbreviation, RestType } from '../features/types';
import { emitRest, restEventForType } from './restEvents';
import { RestMode } from './types';
import { GridDirection, GridSize } from '@mui/material/Grid2/Grid2';
import { Breakpoint } from '@mui/material/styles';

const restTypes = [RestType.SR, RestType.LR, RestType.DW];

type ResponsiveStyleValue<T> =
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
};

export const RestControls = memo(
  ({ mode = 'global-controls', onRest, ButtonProps = {}, direction = 'row', size = 12 }: RestControlsProps) => (
    <Grid
      container
      size={size}
      justifyContent="space-between"
      spacing={1}
      direction={direction}
      sx={{ height: { md: '100%' }, alignContent: { md: 'space-between' } }}
    >
      {restTypes.map((restType) => {
        return (
          <Tooltip key={restType} title={`Reset ${restType}`}>
            <Button
              size="small"
              sx={{ flex: { xs: 1, md: 'initial' }, width: { md: '100%' }, minWidth: 0, ...ButtonProps.sx }}
              onClick={() => {
                if (mode === 'global-controls') emitRest(restEventForType(restType));
                onRest?.(restType);
              }}
              {...ButtonProps}
            >
              {getRestTypeAbbreviation(restType)}
            </Button>
          </Tooltip>
        );
      })}
    </Grid>
  )
);
