import { TabContext } from '@mui/lab';
import TabPanel, { TabPanelProps } from '@mui/lab/TabPanel';
import { Box } from '@mui/material';
import React from 'react';
import { DiceMenu, MainMenu } from '../../components';
import { AppPages, mergeSx, scrollBackgroundSx, usePageNavigation } from '../../utils';
import { CharacterPage } from '../character';
import { CreaturesPage } from '../creatures';
import { Inventory } from '../inventory';
import { Options } from '../options';
import { CharacterPreview } from '../preview';
import { SpellsPage } from '../spells';
import { PageContainer } from './PageContainer';

/* merging tabPanelProps with some default SX, ...*/
const commonTabPanelProps = (props?: Omit<TabPanelProps, 'value'>): Omit<TabPanelProps, 'value'> => ({
  keepMounted: true,
  ...props,
  sx: mergeSx(
    {
      p: 0,
      alignSelf: 'stretch',
      alignContent: 'center',
    },
    props?.sx ? props.sx : {}
  ),
});

export const MainContainer = () => {
  const [page] = usePageNavigation();

  return (
    <Box sx={scrollBackgroundSx}>
      <TabContext value={page}>
        <MainMenu />
        <PageContainer>
          <TabPanel value={AppPages.CharacterPreview.id} {...commonTabPanelProps()}>
            <CharacterPreview />
          </TabPanel>
          <TabPanel value={AppPages.Character.id} {...commonTabPanelProps({ sx: { width: '100%' } })}>
            <CharacterPage />
          </TabPanel>
          <TabPanel value={AppPages.Inventory.id} {...commonTabPanelProps({ sx: { width: '100%' } })}>
            <Inventory />
          </TabPanel>
          <TabPanel value={AppPages.Spells.id} {...commonTabPanelProps({ sx: { width: '100%' } })}>
            <SpellsPage />
          </TabPanel>
          <TabPanel value={AppPages.Creatures.id} {...commonTabPanelProps({ sx: { width: '100%' } })}>
            <CreaturesPage />
          </TabPanel>
          <TabPanel value={AppPages.Options.id} {...commonTabPanelProps({ sx: { width: '100%' } })}>
            <Options />
          </TabPanel>
        </PageContainer>
        <DiceMenu />
      </TabContext>
    </Box>
  );
};
