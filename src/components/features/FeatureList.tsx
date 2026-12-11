import { Grid2 as Grid } from '@mui/material';
import { useAtomValue, useSetAtom } from 'jotai';
import { PrimitiveAtom } from 'jotai/vanilla/atom';
import React, { useCallback } from 'react';
import { MainColor } from '../../utils';
import { RestControls, RestEvent, RestMode, restTypeForEvent, useRestSubscription } from '../rest-controls';
import { ResourceCounterDisplay, StyledPaper } from '../shared';
import { EditableListHeader } from '../shared/editable-list-header';
import { FeatureAtoms, FeatureAtomsAtom, initFeatureAtomValue } from './atoms';
import { FeatureHeader, FeatureItem, FeatureUsageIcons } from './components';
import { FeatureItemType, RestType } from './types';

export const FeatureList = ({
  restMode = 'global-controls',
  display = 'counter',
}: {
  restMode?: RestMode;
  display?: ResourceCounterDisplay;
}) => {
  const features = useAtomValue(FeatureAtomsAtom);
  const setFeatures = useSetAtom(FeatureAtoms);
  const resetFeatures = useCallback(
    (restType: RestType) => {
      setFeatures((prevFeatures) =>
        prevFeatures.map((feature) => (feature.type === restType ? { ...feature, used: feature.maxUsages } : feature))
      );
    },
    [setFeatures]
  );
  const handleRest = useCallback(
    (event: RestEvent) => {
      resetFeatures(restTypeForEvent(event));
    },
    [resetFeatures]
  );
  useRestSubscription(restMode, handleRest);

  const addFeature = () => {
    setFeatures((prevFeatures) => [...prevFeatures, initFeatureAtomValue]);
  };

  return (
    <Grid
      container
      size={12}
      component={StyledPaper}
      sx={{
        '& .iconRow:not(.iconRow ~ .iconRow)': { borderTop: `1px dotted ${MainColor}` },
      }}
    >
      <EditableListHeader
        label={'Features'}
        addItemLabel={'Add Feature'}
        {...{ addItem: display === 'counter' ? addFeature : undefined }}
      />
      {display === 'counter' && <FeatureHeader />}
      {features.map((featureAtom: PrimitiveAtom<FeatureItemType>, index) =>
        display === 'counter' ? (
          <FeatureItem featureAtom={featureAtom} key={index} index={index} />
        ) : (
          <FeatureUsageIcons featureAtom={featureAtom} key={index} />
        )
      )}
      {(restMode === 'local-controls' || restMode === 'global-controls') && (
        <RestControls
          wrapperSx={{ pt: 2 }}
          mode={restMode}
          onRest={restMode === 'local-controls' ? resetFeatures : undefined}
          ButtonProps={{ variant: 'outlined' }}
        />
      )}
    </Grid>
  );
};
