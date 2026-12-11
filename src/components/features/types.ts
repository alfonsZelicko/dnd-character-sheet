import { PrimitiveAtom } from 'jotai/vanilla/atom';
import { ReactNode } from 'react';

export enum RestType {
  LR = 'Long Rest',
  SR = 'Short Rest',
  DW = 'Dawn',
}

export const getRestTypeAbbreviation = (restType: RestType): string =>
  Object.keys(RestType).find((k) => RestType[k as keyof typeof RestType] === restType) || '';

export type FeatureItemType = {
  used: number;
  featureName: string;
  type: RestType;
  maxUsages: number;
};

export type FeatureUsageIconsProps = {
  featureAtom: PrimitiveAtom<FeatureItemType>;
  icon?: ReactNode;
  checkedIcon?: ReactNode;
  max?: number;
};
