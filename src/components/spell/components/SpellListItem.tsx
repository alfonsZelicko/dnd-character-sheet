import CheckBoxOutlinedIcon from '@mui/icons-material/CheckBoxOutlined';
import { Box, Checkbox, SxProps, Tooltip, Typography } from '@mui/material';
import { useSetAtom } from 'jotai';
import React, { memo } from 'react';
import { RemoveButton } from '../../shared';
import { getSpellByName, knownSpellsAtom, selectedSpellAtom } from '../atoms';
import { schoolIconConfig, SchoolName, SpellListItemProps } from '../types';

const spellNameSx = (isPrepared: boolean): SxProps => ({
  flex: 1,
  minWidth: 0,
  overflow: 'hidden',
  textOverflow: 'ellipsis',
  whiteSpace: 'nowrap',
  color: isPrepared ? '--app-main-color' : 'text.disabled',
  fontWeight: 400,
  cursor: 'pointer',
  '&:hover': { fontWeight: 600 },
});

export const SpellListItem = memo(function SpellListItem({ level, spell }: SpellListItemProps) {
  const setKnownSpells = useSetAtom(knownSpellsAtom);
  const setSelectedSpell = useSetAtom(selectedSpellAtom);

  const removeSpell = () => {
    setKnownSpells((currentSpells) => {
      const nextSpells = [...currentSpells];
      nextSpells[level] = (currentSpells[level] ?? []).filter((currentSpell) => currentSpell.name !== spell.name);
      return nextSpells;
    });
  };

  const togglePrepared = () => {
    setKnownSpells((currentSpells) => {
      const nextSpells = [...currentSpells];
      nextSpells[level] = (currentSpells[level] ?? []).map((currentSpell) =>
        currentSpell.name === spell.name ? { ...currentSpell, prepared: !currentSpell.prepared } : currentSpell
      );
      return nextSpells;
    });
  };

  const school = schoolIconConfig[spell.school];
  const isPrepared = Boolean(spell.prepared);
  return (
    <Box component="li" display="flex" alignItems="center" gap={1} width="100%" minWidth={0}>
      {school && (
        <Tooltip title={SchoolName[spell.school]}>
          <school.Icon sx={{ color: isPrepared ? school.color : 'text.disabled', flexShrink: 0 }} />
        </Tooltip>
      )}
      <Typography
        sx={spellNameSx(isPrepared)}
        onClick={() =>
          setSelectedSpell(
            getSpellByName(spell.name, level) ?? {
              name: spell.name,
              searchName: spell.name.toLowerCase(),
              level,
              school: spell.school,
              classes: { fromClassList: [] },
            }
          )
        }
        role="button"
        tabIndex={0}
        onKeyDown={(event) => {
          if (event.key === 'Enter' || event.key === ' ') {
            event.preventDefault();
            setSelectedSpell(
              getSpellByName(spell.name, level) ?? {
                name: spell.name,
                searchName: spell.name.toLowerCase(),
                level,
                school: spell.school,
                classes: { fromClassList: [] },
              }
            );
          }
        }}
        aria-label={`Show details for ${spell.name}`}
        title={spell.name}
      >
        {spell.name}
      </Typography>
      <Tooltip title={isPrepared ? 'Prepared' : 'Unprepared'}>
        <Checkbox
          size="small"
          checked={isPrepared}
          onChange={togglePrepared}
          checkedIcon={<CheckBoxOutlinedIcon />}
          inputProps={{ 'aria-label': `Prepare ${spell.name}` }}
          sx={{ flexShrink: 0, p: 0.5 }}
        />
      </Tooltip>
      <RemoveButton
        onClick={removeSpell}
        wrapperSx={{ flexShrink: 0, ml: 'auto' }}
        tooltip={`Remove ${spell.name}`}
        ariaLabel={`Remove ${spell.name}`}
        IconProps={{ fontSize: 'small' }}
      />
    </Box>
  );
});
