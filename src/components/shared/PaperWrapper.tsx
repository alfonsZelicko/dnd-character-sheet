import { Paper, styled } from '@mui/material';
import { dottedBorder, MainContentColor } from '../../utils';

export const StyledPaper = styled(Paper)({
  // backgroundColor: 'transparent', //alpha(theme.palette.primary.main, 0.1),
  backgroundColor: MainContentColor,
  backdropFilter: 'blur(5px)',
  border: dottedBorder,
  boxShadow: 'none',
  padding: '8px',
});
