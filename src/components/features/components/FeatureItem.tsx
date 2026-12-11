import { Box, Checkbox, Grid2 as Grid, Tooltip } from '@mui/material';
import { useAtomValue, useSetAtom } from 'jotai';
import { selectAtom } from 'jotai/utils';
import { PrimitiveAtom } from 'jotai/vanilla/atom';
import React, { memo } from 'react';
import { MainColor, mergeSx } from '../../../utils';
import { RemoveButton, SquareRadioCheckedIcon, SquareRadioIcon } from '../../shared';
import { toggleCounterValue } from '../../shared/resource-counter/counter-utils';
import {
  resourceUsageIconCheckboxSx,
  resourceUsageIconsLabelSx,
  resourceUsageIconsRowSx,
  resourceUsageIconsSx,
} from '../../shared/resource-counter/styles';
import { FeatureAtoms } from '../atoms';
import { FeatureItemType, FeatureUsageIconsProps } from '../types';
import { FeatureName, FeatureNumberInput, FeatureType } from './FIComponents';

export const FeatureItem = memo(
  ({ featureAtom, index }: { featureAtom: PrimitiveAtom<FeatureItemType>; index: number }) => {
    const setFeatures = useSetAtom(FeatureAtoms);
    const removeFeature = () => {
      setFeatures((prevFeatures) => prevFeatures.filter((_, i) => i !== index));
    };

    return (
      <Grid container size={12} spacing={1} flexWrap={'nowrap'} alignItems="flex-end">
        <Grid size={'grow'}>
          <FeatureName featureAtom={featureAtom} />
        </Grid>
        <Grid sx={{ width: 20 }}>
          <FeatureNumberInput featureAtom={featureAtom} name="maxUsages" />
        </Grid>
        <Grid sx={{ width: 45, display: 'flex', alignItems: 'flex-end' }}>
          <FeatureType featureAtom={featureAtom} />
        </Grid>
        <Grid sx={{ width: 20 }}>
          <FeatureNumberInput featureAtom={featureAtom} name="used" />
        </Grid>
        <Grid sx={{ width: 25 }}>
          <RemoveButton
            onClick={() => removeFeature()}
            wrapperSx={{ flexShrink: 0, ml: 'auto' }}
            tooltip={`Remove feature`}
            ariaLabel={`Remove feature`}
            IconProps={{ fontSize: 'small' }}
          />
        </Grid>
      </Grid>
    );
  }
);

export const FeatureUsageIcons = memo(
  ({
    featureAtom,
    icon = <SquareRadioIcon fontSize="small" />,
    checkedIcon = <SquareRadioCheckedIcon fontSize="small" />,
  }: FeatureUsageIconsProps) => {
    const usageAtom = React.useMemo(() => selectAtom(featureAtom, (feature) => feature.used), [featureAtom]);
    const itemMaxAtom = React.useMemo(() => selectAtom(featureAtom, (feature) => feature.maxUsages), [featureAtom]);
    const label = useAtomValue(featureAtom).featureName;
    const used = useAtomValue(usageAtom);
    const itemMax = useAtomValue(itemMaxAtom);
    const setItem = useSetAtom(featureAtom);

    if (itemMax < 1) return null;

    const toggleUsage = (index: number) => {
      setItem((current) => ({
        ...current,
        used: Math.min(current.maxUsages, toggleCounterValue(current.used, index + 1)),
      }));
    };

    return (
      <Grid
        container
        sx={mergeSx(resourceUsageIconsRowSx, {
          borderBottom: `1px dotted ${MainColor}`,
        })}
        className={'iconRow'}
        size={12}
        spacing={1}
        flexWrap={'nowrap'}
        alignItems="flex-end"
      >
        <Tooltip title={label}>
          <Box component="span" sx={resourceUsageIconsLabelSx}>
            {label}
          </Box>
        </Tooltip>
        <Box sx={resourceUsageIconsSx}>
          {Array.from({ length: Math.max(0, itemMax) }, (_, index) => (
            <Checkbox
              key={index}
              size="small"
              checked={index < used}
              onChange={() => toggleUsage(index)}
              icon={icon}
              checkedIcon={checkedIcon}
              inputProps={{ 'aria-label': `${label} usage ${index + 1}` }}
              sx={resourceUsageIconCheckboxSx}
            />
          ))}
        </Box>
      </Grid>
    );
  }
);
