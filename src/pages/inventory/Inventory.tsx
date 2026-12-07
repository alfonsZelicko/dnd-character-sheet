import React from 'react';
import { Grid2 as Grid } from '@mui/material';
import {
  ArmorInventory,
  BackpackAtomsAtom,
  Coins,
  InventoryList,
  MagicItems,
  QuickSlotAtomsAtom,
  WeaponInventory,
} from '../../components';
import { useAtomValue } from 'jotai';
import { Notes } from '../../components/notes';
import { InventoryNotesAtom } from './atoms';

export const Inventory = () => {
  const backpackItems = useAtomValue(BackpackAtomsAtom);
  const quickSlotItems = useAtomValue(QuickSlotAtomsAtom);

  return (
    <Grid container size={12} spacing={2} alignItems="stretch">
      {/* coins/inventory list section*/}
      <Grid
        container
        size={{ xs: 12, md: 4 }}
        direction="column"
        sx={{ justifyContent: 'space-between', height: 'auto' }}
      >
        <Coins />
        <InventoryList inventoryItems={backpackItems} nameDescription={'Backpack Inventory'} maxItems={12} />
        <InventoryList inventoryItems={quickSlotItems} nameDescription={'Quick slots'} />
      </Grid>
      {/* magic items section */}
      <Grid
        container
        size={{ xs: 12, md: 3 }}
        direction="column"
        sx={{ alignSelf: 'stretch', justifyContent: 'space-between' }}
      >
        <MagicItems />
      </Grid>
      {/* weapons/armor/notes section*/}
      <Grid
        container
        size={{ xs: 12, md: 5 }}
        direction="column"
        wrap="nowrap"
        sx={{ alignSelf: 'stretch', minHeight: 0 }}
        spacing={2}
      >
        <WeaponInventory />
        <ArmorInventory />
        <Notes
          atom={InventoryNotesAtom}
          arrayIndex={0}
          rows={0}
          placeholder="Inventory notes"
          WrapperProps={{ sx: { flex: 1, minHeight: 0, p: 1 } }}
        />
      </Grid>
    </Grid>
  );
};
