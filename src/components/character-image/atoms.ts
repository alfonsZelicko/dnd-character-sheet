import { atomWithStorage } from '../../features';

export const CharacterPictureAtom = atomWithStorage<string | null>('character-picture', null);

export const ApplyCharaPicMaskAtom = atomWithStorage<boolean | null>('character-picture-mask', true);

export const ShowDiceMenuAtom = atomWithStorage<boolean | null>('show-dice-menu', true);
