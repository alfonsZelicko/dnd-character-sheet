import React, { memo } from 'react';
import { Button, Grid2 as Grid, Tooltip } from '@mui/material';
import { getRestTypeAbbreviation, RestType } from '../features/types';
import { emitRest, restEventForType } from './restEvents';
import { mergeSx } from '../../utils';
import { RestControlsProps } from '../shared/number-input/types';

const REST_TYPES = [RestType.SR, RestType.LR, RestType.DW];

export const RestControls = memo(
  ({
    mode = 'global-controls',
    onRest,
    ButtonProps = {},
    direction = 'row',
    size = 12,
    wrapperSx = {},
  }: RestControlsProps) => (
    <Grid
      container
      size={size}
      justifyContent="space-between"
      spacing={1}
      sx={mergeSx(
        { height: { md: '100%' }, alignContent: { md: 'space-between' }, flexDirection: direction },
        wrapperSx
      )}
    >
      {REST_TYPES.map((restType) => (
        <Tooltip key={restType} title={`Reset ${restType}`}>
          <Button
            {...ButtonProps}
            size="small"
            sx={mergeSx({ alignSelf: 'stretch', flex: '1 1 0%', minWidth: 0, width: '100%' }, ButtonProps.sx)}
            onClick={() => {
              if (mode === 'global-controls') emitRest(restEventForType(restType));
              onRest?.(restType);
            }}
          >
            {getRestTypeAbbreviation(restType)}
          </Button>
        </Tooltip>
      ))}
    </Grid>
  )
);
