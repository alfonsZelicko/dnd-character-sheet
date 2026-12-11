import FilterIcon from '@mui/icons-material/Filter';
import Filter1Icon from '@mui/icons-material/Filter1';
import Filter2Icon from '@mui/icons-material/Filter2';
import Filter3Icon from '@mui/icons-material/Filter3';
import Filter4Icon from '@mui/icons-material/Filter4';
import Filter5Icon from '@mui/icons-material/Filter5';
import Filter6Icon from '@mui/icons-material/Filter6';
import Filter7Icon from '@mui/icons-material/Filter7';
import Filter8Icon from '@mui/icons-material/Filter8';
import Filter9Icon from '@mui/icons-material/Filter9';
import Filter9PlusIcon from '@mui/icons-material/Filter9Plus';
import InfoOutlinedIcon from '@mui/icons-material/InfoOutlined';
import { Autocomplete, Box, Button, IconButton, TextField, Tooltip } from '@mui/material';
import { useSetAtom } from 'jotai';
import React, { memo, SyntheticEvent } from 'react';
import { knownSpellsAtom, selectedSpellAtom } from '../atoms';
import { useSpellFilter } from '../hooks/useSpellFilter';
import { autocompleteOptionLabelNameSx, buttonSx, spellPickerSx, textFieldSx } from '../styles';
import { schoolIconConfig, SchoolName, SpellPickerProps, SpellRecord } from '../types';

const getSpellLabel = (option: SpellRecord) => `${option.name}`;

const isSpellEqual = (option: SpellRecord, value: SpellRecord) => option.name === value.name;

const levelIcons = [
  FilterIcon,
  Filter1Icon,
  Filter2Icon,
  Filter3Icon,
  Filter4Icon,
  Filter5Icon,
  Filter6Icon,
  Filter7Icon,
  Filter8Icon,
  Filter9Icon,
  Filter9PlusIcon,
];

export const SpellPicker = memo(function SpellPicker({ ...restProps }: SpellPickerProps) {
  const { options, inputValue, selectedSpell, handleInputChange, handleChange, reset } = useSpellFilter();
  const setKnownSpells = useSetAtom(knownSpellsAtom);
  const setSelectedSpell = useSetAtom(selectedSpellAtom);

  const passThroughFilterOptions = <T,>(options: T[]) => options;

  const addSelectedSpell = () => {
    if (!selectedSpell) return;

    const { level, name, school } = selectedSpell;
    setKnownSpells((knownSpells) => {
      const spellsAtLevel = knownSpells[level] ?? [];
      if (spellsAtLevel.some((spell) => spell.name === name)) {
        return knownSpells;
      }

      const updatedSpells = [...knownSpells];
      updatedSpells[level] = [...spellsAtLevel, { name, school, prepared: true, byClasses: [] }];
      return updatedSpells;
    });
    reset();
  };

  const pickSpell = (_: SyntheticEvent, value: SpellRecord | null) => {
    setSelectedSpell(value);
    handleChange(_, value);
  };

  return (
    <Box sx={spellPickerSx}>
      <Autocomplete<SpellRecord, false, false, false>
        options={options}
        filterOptions={passThroughFilterOptions}
        value={selectedSpell}
        inputValue={inputValue}
        onInputChange={handleInputChange}
        onChange={pickSpell}
        getOptionLabel={getSpellLabel}
        isOptionEqualToValue={isSpellEqual}
        renderInput={(params) => (
          <TextField {...params} variant="filled" placeholder="Search spell..." sx={textFieldSx} />
        )}
        renderOption={(props, option) => {
          const { key, ...optionProps } = props;
          const LevelIcon = levelIcons[option.level > 9 ? 10 : option.level];
          const school = schoolIconConfig[option.school];

          return (
            <li key={key} {...optionProps}>
              <Box display="flex" justifyContent="space-between" width="100%" alignItems="center">
                {school && (
                  <Tooltip title={SchoolName[option.school]}>
                    <school.Icon sx={{ color: school.color }} />
                  </Tooltip>
                )}
                <Box component={'span'} sx={autocompleteOptionLabelNameSx}>
                  {option.name}
                </Box>
                {LevelIcon ? <LevelIcon /> : option.level}
                <Tooltip title={`Show details for ${option.name}`}>
                  <IconButton
                    size="small"
                    aria-label={`Show details for ${option.name}`}
                    onMouseDown={(event) => event.preventDefault()}
                    onClick={(event) => {
                      event.stopPropagation();
                      setSelectedSpell(option);
                    }}
                  >
                    <InfoOutlinedIcon fontSize="small" />
                  </IconButton>
                </Tooltip>
              </Box>
            </li>
          );
        }}
        {...restProps}
      />

      <Button variant="contained" onClick={addSelectedSpell} disabled={!selectedSpell} sx={buttonSx}>
        Add
      </Button>
    </Box>
  );
});
