import { Paper, styled } from '@mui/material';
import { dottedBorder, MainContentColor } from '../../utils';

export const StyledPaper = styled(Paper)({
  // backgroundColor: 'transparent', //alpha(theme.palette.primary.main, 0.1),
  backgroundColor: MainContentColor,
  backdropFilter: 'blur(5px)',
  border: dottedBorder,
  // backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg'%3E%3Crect x='0%25' y='0%25' width='100%25' height='100%25' fill='transparent' stroke='black' stroke-width='3px' stroke-dasharray='14 8' /%3E%3C/svg%3E")`,
  boxShadow: 'none',
  padding: '8px',
});
