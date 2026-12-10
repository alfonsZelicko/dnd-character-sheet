import { atomWithStorage } from '../../features';

export const CharacterPictureAtom = atomWithStorage<string | null>('character-picture', null);

export const ApplyCharaPicMask = atomWithStorage<boolean | null>('character-picture-mask', true);
