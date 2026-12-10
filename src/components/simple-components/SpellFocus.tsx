import { useAtom } from 'jotai';
import { TextInput } from '../shared';
import React from 'react';
import { spellFocusAtom } from './atoms';

export const SpellFocus = () => {
  const [spellFocus, setSpellFocus] = useAtom(spellFocusAtom);
  return (
    <TextInput
      label={'Spell casting focus'}
      placeholder={'What is your spell focus?'}
      value={spellFocus}
      onChange={(e) => setSpellFocus(e.target.value)}
      sx={{ '& input': { fontWeight: '200', fontSize: '1.2rem' } }}
    />
  );
};
