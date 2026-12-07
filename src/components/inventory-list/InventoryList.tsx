import React from 'react';
import { Grid2 as Grid, Paper } from '@mui/material';
import { InventoryItem } from './InventoryItem';
import { InventoryHeader } from './InventoryHeader';
import { InventoryHeaderProps, InventoryListProps } from './types';

export const InventoryList = ({
  nameDescription,
  inventoryItems,
  maxItems = 20,
}: InventoryHeaderProps & InventoryListProps) => {
  return (
    <Grid container size={12} component={Paper} direction={'column'} sx={{ p: 1 }}>
      <InventoryHeader nameDescription={nameDescription} />
      {inventoryItems.slice(0, maxItems).map((item, index) => (
        <InventoryItem item={item} key={index} />
      ))}
    </Grid>
  );
};
