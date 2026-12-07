import { skillAtom } from './atoms';
import { useAtom } from 'jotai';
import React, { ChangeEvent, memo, useCallback } from 'react';
import { Checkbox, Tooltip } from '@mui/material';
import BookOutlinedTwoToneIcon from '@mui/icons-material/BookOutlined';
import BookTwoToneIcon from '@mui/icons-material/BookTwoTone';
import SchoolOutlinedIcon from '@mui/icons-material/SchoolOutlined';
import SchoolTwoToneIcon from '@mui/icons-material/SchoolTwoTone';
import { ProfAndExpType, SkillsType } from './types';

export const ExpertiseAndProficiency = memo(({ skillName }: { skillName: SkillsType }) => {
  const [{ proficiencyAndExpertise }, setSkill] = useAtom(skillAtom(skillName));

  const calcNextState = useCallback(
    (prevProfAndExp: ProfAndExpType, { name, checked }: EventTarget & HTMLInputElement): ProfAndExpType => {
      let newProficiencyAndExpertise = prevProfAndExp;

      if (name === 'expertise') {
        newProficiencyAndExpertise = checked ? 2 : 1;
      } else {
        //name === 'proficiency'
        if (newProficiencyAndExpertise === 2) {
          newProficiencyAndExpertise = 1;
        } else {
          newProficiencyAndExpertise = checked ? 1 : 0;
        }
      }

      return newProficiencyAndExpertise;
    },
    []
  );

  const handleChangeExpOrProf = (event: ChangeEvent<HTMLInputElement>) => {
    setSkill((prev) => ({
      ...prev,
      proficiencyAndExpertise: calcNextState(prev.proficiencyAndExpertise, event.target),
    }));
  };

  return (
    <>
      <Tooltip title={'proficiency'}>
        <Checkbox
          size={'small'}
          name={'proficiency'}
          icon={<BookOutlinedTwoToneIcon />}
          checkedIcon={<BookTwoToneIcon />}
          onChange={handleChangeExpOrProf}
          checked={proficiencyAndExpertise >= 1}
        />
      </Tooltip>
      <Tooltip title={'expertise'}>
        <Checkbox
          size={'small'}
          name={'expertise'}
          icon={<SchoolOutlinedIcon />}
          checkedIcon={<SchoolTwoToneIcon />}
          onChange={handleChangeExpOrProf}
          checked={proficiencyAndExpertise === 2}
        />
      </Tooltip>
    </>
  );
});
