import { Grid2 as Grid } from '@mui/material';
import { useAtomValue, useSetAtom } from 'jotai';
import { PrimitiveAtom } from 'jotai/vanilla/atom';
import React, { useCallback } from 'react';
import { RestControls, RestEvent, RestMode, restTypeForEvent, useRestSubscription } from '../rest-controls';
import { ResourceCounterDisplay, StyledPaper } from '../shared';
import { EditableListHeader } from '../shared/editable-list-header';
import { FeatureAtoms, FeatureAtomsAtom } from './atoms';
import { FeatureHeader, FeatureItem } from './components';
import { FeatureItemType, RestType } from './types';

export const FeatureList = ({
  restMode = 'global-controls',
  display = 'counter',
}: {
  restMode?: RestMode;
  display: ResourceCounterDisplay;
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

  return (
    <Grid container size={12} component={StyledPaper}>
      <EditableListHeader label={'Features'} />
      {display === 'counter' && <FeatureHeader />}
      {features.map((featureAtom: PrimitiveAtom<FeatureItemType>, index) =>
        display === 'counter' ? <FeatureItem featureAtom={featureAtom} key={index} /> : <></>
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
