import { Box, Chip, Divider, Tooltip, Typography } from '@mui/material';
import { useAtomValue, useSetAtom } from 'jotai';
import React, { useEffect, useRef } from 'react';
import { knownSpellsAtom, selectedSpellAtom } from '../atoms';
import { schoolIconConfig, SchoolName, SpellClassChipsProps, SpellEntry } from '../types';
import { ComponentLabel } from '../../shared';

const IGNORED_KEYS = new Set([
  'name',
  'searchName',
  'level',
  'classes',
  'entries',
  'school',
  'source',
  'sourceSub',
  'sourceShortName',
  'page',
  'id',
]);

const OBJECT_IGNORED_KEYS = new Set(['type', 'source', 'sourceSub', 'sourceShortName']);

const PROPERTY_LABELS: Record<string, string> = {
  time: 'Casting time',
  range: 'Range/Area',
  components: 'Components',
  duration: 'Duration',
  savingThrow: 'Attack/Save',
  savingThrows: 'Attack/Save',
  damageInflict: 'Damage/Effect',
  damageType: 'Damage type',
  areaTags: 'Area',
  conditionInflict: 'Conditions',
  spellAttack: 'Attack',
  target: 'Target',
  entriesHigherLevel: 'At Higher Levels',
};

const formatValue = (value: unknown): string => {
  if (value === null || value === undefined || value === false) return '';
  if (typeof value === 'string' || typeof value === 'number') return String(value);

  if (Array.isArray(value)) {
    return value
      .map((item) => {
        if (item && typeof item === 'object' && 'duration' in item) {
          const { concentration, duration } = item as Record<string, unknown>;
          return [formatValue(concentration), formatValue(duration)].filter(Boolean).join(' ');
        }
        return formatValue(item);
      })
      .filter(Boolean)
      .join(', ');
  }

  if (typeof value === 'object') {
    const record = value as Record<string, unknown>;
    if ('v' in record || 's' in record || 'm' in record) {
      return [record.v && 'V', record.s && 'S', record.m && 'M*'].filter(Boolean).join(', ');
    }
    if ('number' in record && 'unit' in record) {
      return [formatValue(record.number), formatValue(record.unit)].filter(Boolean).join(' ');
    }
    if ('amount' in record && 'type' in record) {
      return [formatValue(record.amount), formatValue(record.type)].filter(Boolean).join(' ');
    }
    if ('text' in record) {
      return formatValue(record.text);
    }

    return Object.entries(record)
      .filter(([key, item]) => !OBJECT_IGNORED_KEYS.has(key) && item !== false && item != null)
      .map(([, item]) => formatValue(item))
      .filter(Boolean)
      .join(', ');
  }

  return '';
};

const formatLevel = (level: number): string => {
  if (level === 0) return 'Cantrip';
  const suffix = level === 1 ? 'st' : level === 2 ? 'nd' : level === 3 ? 'rd' : 'th';
  return `${level}${suffix} lvl`;
};

const formatSchool = (school: string): string => SchoolName[school as keyof typeof SchoolName] ?? formatValue(school);

const toLabel = (key: string): string =>
  PROPERTY_LABELS[key] ?? key.replace(/([a-z])([A-Z])/g, '$1 $2').replace(/^./, (letter) => letter.toUpperCase());

const renderEntry = (entry: SpellEntry, key: string): React.ReactNode => {
  if (typeof entry === 'string') {
    return (
      <Typography
        key={key}
        variant="body2"
        sx={{ mb: 1.5, lineHeight: 1.65, fontWeight: 400, fontFamily: 'Special Elite', fontSize: '1rem' }}
      >
        {entry}
      </Typography>
    );
  }

  if (!entry || typeof entry !== 'object') return null;

  const children = entry.entries ?? entry.items ?? [];

  return (
    <Box
      key={key}
      sx={{
        mb: 1.5,
        pl: entry.type === 'list' ? 1.5 : 0,
        borderLeft: entry.type === 'list' ? 1 : 0,
        borderColor: 'divider',
      }}
    >
      {entry.name && (
        <Typography variant="subtitle2" sx={{ mb: 0.5 }}>
          {entry.name}
        </Typography>
      )}
      {children.map((child, index) => renderEntry(child, `${key}-${index}`))}
      {entry.by && (
        <Typography variant="caption" color="text.secondary">
          — {entry.by}
        </Typography>
      )}
    </Box>
  );
};

const DetailProperty = ({ label, value }: { label: string; value: string }) => (
  <Box sx={{ minWidth: 0 }}>
    <Typography variant="caption" color="text.secondary" display="block">
      {label}
    </Typography>
    <Typography variant="body2">{value}</Typography>
  </Box>
);

const SpellClassChips = ({ level, spellName, classes }: SpellClassChipsProps) => {
  const knownSpells = useAtomValue(knownSpellsAtom);
  const setKnownSpells = useSetAtom(knownSpellsAtom);

  const knownSpell = (knownSpells[level] ?? []).find(({ name }) => name === spellName);

  const handleClassPick = (className: string) => {
    if (!knownSpell) return;

    setKnownSpells((currentSpells) => {
      const nextSpells = [...currentSpells];

      nextSpells[level] = (currentSpells[level] ?? []).map((currentSpell) => {
        if (currentSpell.name !== spellName) return currentSpell;

        const currentClasses = currentSpell.byClasses ?? [];

        const byClasses = currentClasses.includes(className)
          ? currentClasses.filter((name) => name !== className)
          : [...currentClasses, className];

        return { ...currentSpell, byClasses };
      });

      return nextSpells;
    });
  };

  return (
    <Box display="flex" flexWrap="wrap" gap={0.75} sx={{ mt: 1 }}>
      {classes.map(({ name, source }, index) => {
        const isAssociated = knownSpell?.byClasses?.includes(name) ?? false;

        return (
          <Tooltip title={'associate with class'}>
            <Chip
              disabled={!knownSpell}
              key={`${source ?? 'unknown-source'}-${name}-${index}`}
              size="small"
              variant={isAssociated ? 'filled' : 'outlined'}
              label={name}
              onClick={() => handleClassPick(name)}
            />
          </Tooltip>
        );
      })}
    </Box>
  );
};

export const SpellDetail = () => {
  const spell = useAtomValue(selectedSpellAtom);
  const spellDetailsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    spellDetailsRef.current?.scrollIntoView({
      behavior: 'smooth',
      block: 'start',
    });
  }, [spell]);

  if (!spell) {
    return (
      <Box sx={{ p: 2, color: 'text.secondary' }}>
        <ComponentLabel variant="body2" sx={{ display: 'block !important' }}>
          Choose a spell to see its details...
        </ComponentLabel>
      </Box>
    );
  }

  const schoolConfig = spell.school ? schoolIconConfig[spell.school] : undefined;
  const SchoolIcon = schoolConfig?.Icon;
  const classes = spell.classes?.fromClassList?.filter(({ name }) => Boolean(name)) ?? [];
  const level = Number.isFinite(spell.level) ? formatLevel(spell.level) : undefined;
  const school = spell.school ? formatSchool(spell.school) : undefined;
  const materialComponent =
    spell.components && typeof spell.components === 'object' ? formatValue(spell.components.m) : '';

  const metadata = Object.entries(spell)
    .filter(([key]) => !IGNORED_KEYS.has(key))
    .map(([key, value]) => ({
      id: key,
      label: toLabel(key),
      value: formatValue(value),
    }))
    .filter((item) => Boolean(item.value));

  return (
    <Box sx={{ p: 2, minWidth: 0, scrollMarginTop: '60px' }} ref={spellDetailsRef}>
      <Box display="flex" alignItems="center" gap={1}>
        {SchoolIcon && <SchoolIcon sx={{ color: schoolConfig.color, fontSize: 28 }} />}
        <Typography variant="h6" component="h2" sx={{ flex: 1, lineHeight: 1.2 }}>
          {spell.name}
        </Typography>
      </Box>

      {(level || school || metadata.length > 0) && (
        <>
          <Divider sx={{ my: 1.5 }} />
          <Box display="grid" gridTemplateColumns="repeat(3, minmax(0, 1fr))" gap={1}>
            {level && <DetailProperty label="Level" value={level} />}
            {school && <DetailProperty label="School" value={school} />}
            {metadata.map((item) => (
              <DetailProperty key={item.id} label={item.label} value={item.value} />
            ))}
          </Box>
        </>
      )}

      <Divider sx={{ my: 1.5 }} />
      {spell.entries?.length ? (
        <Box>{spell.entries.map((entry, index) => renderEntry(entry, `entry-${index}`))}</Box>
      ) : (
        <Typography variant="body2" color="text.secondary" sx={{ fontWeight: 400 }}>
          No description available.
        </Typography>
      )}
      {materialComponent && (
        <Typography variant="body2" sx={{ mt: 1, fontWeight: 400 }}>
          * - {materialComponent}
        </Typography>
      )}

      {classes.length > 0 && (
        <>
          <Divider sx={{ my: 1.5 }} />
          <SpellClassChips level={spell.level} spellName={spell.name} classes={classes} />
        </>
      )}
    </Box>
  );
};
