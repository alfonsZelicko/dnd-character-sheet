import { SxProps } from '@mui/material';

export const motionDivStyles = {
  position: 'absolute',
  right: 80,
  bottom: 80,
  width: 56,
  height: 56,
  pointerEvents: 'auto',
  touchAction: 'none',
};

export const motionBoxSx: SxProps = {
  position: 'absolute',
  top: 4,
  left: 4,
  width: 48,
  height: 48,
};

export const buttonSx = {
  width: 48,
  height: 48,
  borderRadius: '50%',
  backgroundColor: 'background.paper',
  /*  border: '2px solid',
  borderColor: 'primary.main',*/
  boxShadow: 2,
  transition: 'all 0.2s ease-out',
  '&:hover': {
    backgroundColor: 'background.paper',
    transform: 'scale(1.2)',
    boxShadow: 4,
  },
};

export const iconSx = {
  width: 56,
  height: 56,
  position: 'relative',
  zIndex: 1,
  backgroundColor: 'primary.main',
  color: 'primary.contrastText',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  '&:hover': {
    backgroundColor: 'primary.dark',
    opacity: 1,
  },
};
