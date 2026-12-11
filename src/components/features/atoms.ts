import { splitAtom } from 'jotai/utils';
import { atomWithStorage } from '../../features';
import { FeatureItemType, RestType } from './types';

export const initFeatureAtomValue: FeatureItemType = {
  featureName: '',
  type: RestType.SR,
  maxUsages: 0,
  used: 0,
};

const initFeatureAtomsValue: FeatureItemType[] = Array.from({ length: 8 }, () => initFeatureAtomValue);

export const FeatureAtoms = atomWithStorage<FeatureItemType[]>('features', initFeatureAtomsValue);
export const FeatureAtomsAtom = splitAtom(FeatureAtoms);
