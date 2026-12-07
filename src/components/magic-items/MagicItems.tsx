import { Box, Checkbox, FormControlLabel, Grid2 as Grid, Paper, Tooltip } from '@mui/material';
import { atom, useAtomValue, useSetAtom } from 'jotai';
import { selectAtom } from 'jotai/utils';
import React, { memo, useCallback, useMemo } from 'react';
import { Notes } from '../notes';
import { RemoveButton, StyledPaper, StyledStandardTextField } from '../shared';
import { MagicItemAtoms, MagicItemAtomsAtom } from './atoms';
import {
  magicItemAttunementContainerSx,
  magicItemAttunementLabelSx,
  magicItemHeaderSx,
  magicItemNameContainerSx,
} from './styles';
import { AttunementState, MagicItemCardProps, MagicItemProps } from './types';
import { EditableListHeader } from '../shared/editable-list-header';
import CheckBoxTwoToneIcon from '@mui/icons-material/CheckBoxTwoTone';
import IndeterminateCheckBoxTwoToneIcon from '@mui/icons-material/IndeterminateCheckBoxTwoTone';

const emptyMagicItem = () => ({ name: '', description: '', attunement: 'not-attuned' as AttunementState });

const ATTUNEMENT_CYCLE: AttunementState[] = ['not-attuned', 'attuned', 'not-required'];

const ATTUNEMENT_LABELS: Record<AttunementState, string> = {
  attuned: 'Attuned',
  'not-attuned': 'Not attuned',
  'not-required': 'Not required',
};

const AttunedCheckbox = memo(function AttunedCheckbox({ magicItemAtom }: MagicItemProps) {
  const attunementAtom = useMemo(() => selectAtom(magicItemAtom, (item) => item.attunement), [magicItemAtom]);
  const attunement = useAtomValue(attunementAtom);
  const setMagicItem = useSetAtom(magicItemAtom);

  const handleClick = useCallback(() => {
    setMagicItem((item) => {
      const next = ATTUNEMENT_CYCLE[(ATTUNEMENT_CYCLE.indexOf(item.attunement) + 1) % ATTUNEMENT_CYCLE.length];
      return { ...item, attunement: next };
    });
  }, [setMagicItem]);

  return (
    <Tooltip title={ATTUNEMENT_LABELS[attunement]} arrow>
      <FormControlLabel
        sx={magicItemAttunementLabelSx}
        control={
          <Checkbox
            checked={attunement === 'attuned'}
            indeterminate={attunement === 'not-required'}
            checkedIcon={<CheckBoxTwoToneIcon />}
            indeterminateIcon={<IndeterminateCheckBoxTwoToneIcon />}
            onClick={handleClick}
            onChange={() => {}}
          />
        }
        label="Attuned"
        labelPlacement="start"
      />
    </Tooltip>
  );
});

const ItemName = memo(function ItemName({ magicItemAtom }: MagicItemProps) {
  const nameAtom = useMemo(() => selectAtom(magicItemAtom, (item) => item.name), [magicItemAtom]);
  const name = useAtomValue(nameAtom);
  const setMagicItem = useSetAtom(magicItemAtom);

  const handleChange = useCallback(
    (event: React.ChangeEvent<HTMLInputElement>) => {
      setMagicItem((item) => ({ ...item, name: event.target.value }));
    },
    [setMagicItem]
  );

  return (
    <StyledStandardTextField
      value={name}
      onChange={handleChange}
      placeholder="Item name"
      variant="standard"
      fullWidth
      sx={{ '& input': { textAlign: 'left', fontSize: '1rem', fontWeight: 600 } }}
    />
  );
});

const ItemDescription = memo(function ItemDescription({ magicItemAtom }: MagicItemProps) {
  const descriptionAtom = useMemo(
    () =>
      atom(
        (get) => get(magicItemAtom).description,
        (get, set, update: React.SetStateAction<string>) => {
          const currentDescription = get(magicItemAtom).description;
          const description = typeof update === 'function' ? update(currentDescription) : update;
          set(magicItemAtom, (item) => ({ ...item, description }));
        }
      ),
    [magicItemAtom]
  );

  return (
    <Notes
      atom={descriptionAtom}
      placeholder="Item Description"
      rows={2}
      WrapperProps={{ component: 'div', sx: { height: 'inherit' } }}
    />
  );
});

export const MagicItem = memo(function MagicItem({ magicItemAtom, index }: MagicItemCardProps) {
  const setMagicItems = useSetAtom(MagicItemAtoms);

  const handleRemove = useCallback(() => {
    void setMagicItems((curr) => curr.filter((_, i) => i !== index));
  }, [setMagicItems, index]);

  return (
    <Grid size={12} component={StyledPaper} className="paperItem">
      <Box sx={magicItemHeaderSx}>
        <Box sx={magicItemNameContainerSx}>
          <ItemName magicItemAtom={magicItemAtom} />
        </Box>
        <Box sx={magicItemAttunementContainerSx}>
          <AttunedCheckbox magicItemAtom={magicItemAtom} />
        </Box>
        <RemoveButton onClick={handleRemove} tooltip="Delete magic item" ariaLabel="Remove magic item" />
      </Box>
      <ItemDescription magicItemAtom={magicItemAtom} />
    </Grid>
  );
});

export const MagicItems = () => {
  const magicItemAtoms = useAtomValue(MagicItemAtomsAtom);
  const setMagicItems = useSetAtom(MagicItemAtoms);

  const addItem = useCallback(() => setMagicItems((curr) => [...curr, emptyMagicItem()]), [setMagicItems]);

  return (
    <Grid container size={12} component={Paper} direction="column" sx={{ height: '100%', p: 1 }}>
      <EditableListHeader addItem={addItem} label={'Magic Items'} />
      <Grid container size={12} direction="column" spacing={1} sx={{ justifyContent: 'space-between', flex: 1 }}>
        {magicItemAtoms.map((magicItemAtom, index) => (
          <MagicItem key={index} magicItemAtom={magicItemAtom} index={index} />
        ))}
      </Grid>
    </Grid>
  );
};
