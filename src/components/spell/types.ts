import { AutocompleteProps } from '@mui/material';
import ShieldTwoToneIcon from '@mui/icons-material/ShieldTwoTone';
import TravelExploreTwoToneIcon from '@mui/icons-material/TravelExploreTwoTone';
import VisibilityTwoToneIcon from '@mui/icons-material/VisibilityTwoTone';
import PsychologyTwoToneIcon from '@mui/icons-material/PsychologyTwoTone';
import WhatshotTwoToneIcon from '@mui/icons-material/WhatshotTwoTone';
import VisibilityOffTwoToneIcon from '@mui/icons-material/VisibilityOffTwoTone';
import BloodtypeTwoToneIcon from '@mui/icons-material/BloodtypeTwoTone';
import TransformTwoToneIcon from '@mui/icons-material/TransformTwoTone';
import React from 'react';

export type SpellPickerProps = Omit<
  AutocompleteProps<SpellRecord, false, false, false>,
  | 'options'
  | 'value'
  | 'inputValue'
  | 'onInputChange'
  | 'onChange'
  | 'getOptionLabel'
  | 'isOptionEqualToValue'
  | 'renderInput'
>;

export type SpellRecord = {
  name: string;
  searchName: string;
  level: number;
  school: School;
  classes: {
    fromClassList: {
      name: string;
      source: string;
    }[];
  };
  entries?: SpellEntry[];
  time?: { number?: number; unit?: string }[];
  range?: { type?: string; distance?: { type?: string; amount?: number } };
  components?: { v?: boolean; s?: boolean; m?: string | { text?: string } };
  duration?: { type?: string; duration?: { type?: string; amount?: number; upTo?: boolean } }[];
  source?: string;
  [key: string]: unknown;
};

export type SpellEntry =
  | string
  | { type?: string; name?: string; entries?: SpellEntry[]; items?: SpellEntry[]; by?: string; [key: string]: unknown };

export type SpellFile = {
  spell?: SpellRecord[];
};

export const schoolList = {
  A: { label: 'Abjuration' },
  C: { label: 'Conjuration' },
  D: { label: 'Divination' },
  E: { label: 'Enchantment' },
  I: { label: 'Illusion' },
  N: { label: 'Necromancy' },
  T: { label: 'Transmutation' },
  V: { label: 'Evocation' },
} as const;

type SchoolConfig = {
  Icon: React.ElementType;
  color: string;
};

export const schoolIconConfig: Record<School, SchoolConfig> = {
  A: { Icon: ShieldTwoToneIcon, color: '#4A90D9' },
  C: { Icon: TravelExploreTwoToneIcon, color: '#35B8A5' },
  D: { Icon: VisibilityTwoToneIcon, color: '#D6B44C' },
  E: { Icon: PsychologyTwoToneIcon, color: '#A477D4' },
  I: { Icon: VisibilityOffTwoToneIcon, color: '#A5A9C4' },
  N: { Icon: BloodtypeTwoToneIcon, color: '#A83D50' },
  T: { Icon: TransformTwoToneIcon, color: '#72A85A' },
  V: { Icon: WhatshotTwoToneIcon, color: '#E87535' },
};

export type SpellListItemProps = { level: number; spell: KnownSpell };

export type School = keyof typeof schoolList;

export type KnownSpell = {
  name: string;
  school: School;
  prepared: boolean;
  byClasses: string[];
};

type SpellClassItem = {
  name: string;
  source?: string;
};

export type SpellClassChipsProps = {
  level: number;
  spellName: string;
  classes: SpellClassItem[];
};

export const SchoolName: Record<School, string> = Object.fromEntries(
  Object.entries(schoolList).map(([key, value]) => [key, value.label])
) as Record<School, string>;
