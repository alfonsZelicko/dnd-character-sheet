import { Box } from '@mui/material';
import { CustomContentProps, enqueueSnackbar, MaterialDesignContent, OptionsObject, SnackbarMessage } from 'notistack';
import React, { forwardRef } from 'react';

type CustomSnackbarProps = CustomContentProps & {
  icon: React.ReactNode;
};

type CustomSnackbarOptions = {
  icon: React.ReactNode;
};

export const enqueueCustomSnackbar = (message: SnackbarMessage, options: CustomSnackbarOptions) =>
  enqueueSnackbar(message, {
    ...options,
    variant: 'custom',
  } as OptionsObject<'custom'>);

export const CustomSnackbar = forwardRef<HTMLDivElement, CustomSnackbarProps>(({ icon, message, ...props }, ref) => (
  <Box
    sx={{
      position: 'relative',
      overflow: 'hidden',

      '&:hover .snackbar-progress': {
        animationPlayState: 'paused',
      },
    }}
  >
    <MaterialDesignContent
      {...props}
      ref={ref}
      message={
        <>
          {icon}
          {message}
        </>
      }
    />
    <Box
      className="snackbar-progress"
      sx={{
        position: 'absolute',
        bottom: 0,
        left: 0,
        height: 3,
        width: '100%',
        bgcolor: 'rgba(255,255,255,0.7)',
        transformOrigin: 'left',
        animation: 'snackbarProgress 5s linear forwards',

        '@keyframes snackbarProgress': {
          from: { transform: 'scaleX(1)' },
          to: { transform: 'scaleX(0)' },
        },
      }}
    />
  </Box>
));
