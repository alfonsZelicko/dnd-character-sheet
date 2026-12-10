import { atomWithStorage } from '../../features';

const initGoldCoinsAtomsValue: number = 0;
const initSilverCoinsAtomsValue: number = 0;
const initCopperCoinsAtomsValue: number = 0;
const initPlatinumCoinsAtomsValue: number = 0;
const initValuablesAtomValue: string = '';

export const GoldCoinsAtom = atomWithStorage<number>('gold-coins-atom', initGoldCoinsAtomsValue);
export const SilverCoinsAtom = atomWithStorage<number>('silver-coins-atom', initSilverCoinsAtomsValue);
export const CopperCoinsAtom = atomWithStorage<number>('copper-coins-atom', initCopperCoinsAtomsValue);
export const PlatinumCoinsAtom = atomWithStorage<number>('platinum-coins-atom', initPlatinumCoinsAtomsValue);

export const ValuablesAtom = atomWithStorage<string>('valuables-atom', initValuablesAtomValue);
