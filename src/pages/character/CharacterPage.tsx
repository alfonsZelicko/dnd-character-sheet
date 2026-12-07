import { Box, Grid2 as Grid, Paper } from '@mui/material';
import React, { memo } from 'react';
import { CharacterPictureAtom } from '../../components/character-image/atoms';
import {
  characterDescriptionAtom,
  ComponentLabel,
  CurrentHitPoints,
  HitDices,
  ImagePreview,
  LvlAndClass,
  MaxHitPoints,
  Name,
  Race,
  RestControls,
  Speed,
  StyledPaper,
  TemporaryHitPoints,
} from '../../components';
import { CharacterAbilityScores } from './CharacterAbilityScores';
import { CharacterIdentityFields } from './CharacterFields';
import { CharacterTextSection } from './CharacterTextSection';
import {
  characterAlliesAtom,
  characterAppearanceAtom,
  characterBondsAtom,
  characterFlawsAtom,
  characterIdealsAtom,
  characterMotivationAtom,
  characterPersonalityTraitsAtom,
} from './atoms';

const CharacterPortrait = memo(function CharacterPortrait() {
  return (
    <Box component={Paper} sx={{ display: 'flex', justifyContent: 'center', height: '100%' }}>
      <ImagePreview
        atom={CharacterPictureAtom}
        storeAsBlob
        showDeleteButtonOnHover
        sx={{ width: '100%', maxWidth: 340, height: 'auto', minHeight: 260, maxHeight: 420 }}
      />
    </Box>
  );
});

const CharacterIdentity = memo(function CharacterIdentity() {
  return (
    <Box component={Paper} sx={{ height: '100%', display: 'flex', flexDirection: 'column', p: 1 }}>
      <ComponentLabel sx={{ display: 'block !important', textAlign: 'left' }}>Identity</ComponentLabel>
      <Grid container spacing={1}>
        <Grid container size={{ xs: 12, md: 7 }}>
          <Grid size={{ xs: 12, md: 5 }}>
            <Name />
          </Grid>
          <Grid size={{ xs: 12, md: 7 }}>
            <Race />
          </Grid>
          <Grid size={12}>
            <LvlAndClass />
          </Grid>
          <CharacterIdentityFields />
        </Grid>
        <Grid size={{ xs: 12, md: 5 }}>
          <CharacterTextSection
            title="Appearance"
            placeholder="Describe your character's appearance..."
            atom={characterAppearanceAtom}
            rows={7}
            WrapperProps={{ component: StyledPaper }}
          />
        </Grid>
      </Grid>
    </Box>
  );
});

const AbilitySection = memo(function AbilitySection() {
  return (
    <Box component={Paper} sx={{ height: '100%', p: 1 }}>
      <ComponentLabel sx={{ display: 'block !important', textAlign: 'left' }}>Ability scores</ComponentLabel>
      <CharacterAbilityScores />
    </Box>
  );
});

export const CharacterPage = memo(function CharacterPage() {
  return (
    <Grid container spacing={2} sx={{ alignItems: 'stretch', py: 2 }}>
      <Grid size={{ xs: 12, md: 6 }}>
        <CharacterIdentity />
      </Grid>
      <Grid size={{ xs: 12, md: 2 }}>
        <AbilitySection />
      </Grid>
      <Grid size={{ xs: 12, lg: 2 }}>
        <CharacterPortrait />
      </Grid>
      <Grid size={{ xs: 12, lg: 2 }} component={Paper} sx={{ p: 1 }}>
        <ComponentLabel sx={{ display: 'block !important' }}>Hit Points & Speed</ComponentLabel>
        <HitDices headerMode={'show'} restMode={'global'} />
        <RestControls ButtonProps={{ variant: 'outlined', sx: { mt: 1 } }} />
        <Grid container size={12} sx={{ mt: 2 }} spacing={1}>
          <Grid size={6}>
            <TemporaryHitPoints />
          </Grid>
          <Grid size={6}>
            <MaxHitPoints />
          </Grid>
          <Grid size={6}>
            <CurrentHitPoints />
          </Grid>
          <Grid size={6}>
            <Speed />
          </Grid>
        </Grid>
      </Grid>

      <Grid size={{ xs: 12, md: 2 }}>
        <CharacterTextSection
          title="Character Description"
          placeholder="Where did your character come from? What events brought them here?"
          atom={characterDescriptionAtom}
          arrayIndex={0}
          rows={8}
        />
      </Grid>
      <Grid size={{ xs: 12, md: 4 }}>
        <CharacterTextSection
          title="Personality traits"
          placeholder="How does your character behave? What habits or mannerisms stand out?"
          atom={characterPersonalityTraitsAtom}
          rows={4}
        />
      </Grid>
      <Grid size={{ xs: 12, md: 3 }}>
        <CharacterTextSection
          title="Ideals"
          placeholder="What principles guide your character?"
          atom={characterIdealsAtom}
          rows={4}
        />
      </Grid>
      <Grid size={{ xs: 12, md: 3 }}>
        <CharacterTextSection
          title="Bonds"
          placeholder="Who or what matters most to your character?"
          atom={characterBondsAtom}
          rows={4}
        />
      </Grid>
      <Grid size={{ xs: 12, md: 3 }}>
        <CharacterTextSection
          title="Flaws"
          placeholder="What weakness, fear, or vice can get your character into trouble?"
          atom={characterFlawsAtom}
          rows={4}
        />
      </Grid>
      <Grid size={{ xs: 12, md: 3 }}>
        <CharacterTextSection
          title="Motivation and goals"
          placeholder="Why are you adventuring? What do you hope to achieve?"
          atom={characterMotivationAtom}
          rows={4}
        />
      </Grid>
      <Grid size={{ xs: 12, md: 6 }}>
        <CharacterTextSection
          title="Allies and organizations"
          placeholder="Important people, groups, rivals, mentors, or organizations..."
          atom={characterAlliesAtom}
          rows={8}
        />
      </Grid>
    </Grid>
  );
});
