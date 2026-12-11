import { createTheme } from '@mui/material';
import { DefaultThemeColors, InputColor, MainColor, MainContentColor } from './colors';
import { dottedBorder } from './css-styles';

export { InputColor, MainColor, MainContentColor } from './colors';

/* redesign of the Material-UI components */

export const createAppTheme = (mainColor = DefaultThemeColors.main) =>
  createTheme({
    palette: {
      mode: 'light',
      primary: {
        main: mainColor,
      },
    },
    typography: {
      fontFamily: 'Typewriter',
      allVariants: {
        color: MainColor,
        fontWeight: 600,
      },
    },
    components: {
      MuiCheckbox: {
        styleOverrides: {
          root: {
            padding: 1,
            marginTop: 4,
            color: MainColor,
            '&.Mui-checked, &.MuiCheckbox-indeterminate': {
              color: MainColor,
            },
          },
        },
      },
      MuiInputBase: {
        defaultProps: {},
        styleOverrides: {
          input: {
            color: InputColor,
            fontFamily: 'Special Elite',
            fontSize: '1.8rem',
            fontWeight: 600,
            lineHeight: 1.5,
            height: '1.3rem',
            /*this is hardcoded based on the font position inside the element*/
            paddingBottom: '3px !important',
            paddingTop: '15px !important',
          },
        },
      },
      MuiTextField: {
        defaultProps: {
          onMouseDown: (e) => {
            e.stopPropagation();
          },
          autoComplete: 'off',
          slotProps: {
            inputLabel: {
              shrink: true,
            },
          },
        },
      },
      MuiFilledInput: {
        styleOverrides: {
          root: {
            border: dottedBorder,
            borderRadius: '2px',
            padding: '4px 4px 0 0',
            lineHeight: '1rem',
            height: '45px',
            background: 'transparent',
          },
        },
      },
      MuiOutlinedInput: {
        styleOverrides: {
          root: {
            '& input': {
              height: 32,
              paddingBottom: '8px',
            },
            '& .MuiOutlinedInput-notchedOutline': {
              border: '0',
            },
          },
        },
      },
      MuiFormLabel: {
        styleOverrides: {
          root: {
            fontSize: '1em',
            fontWeight: 400,
            textTransform: 'uppercase',
            left: 'unset !important',
            right: '1rem',
            top: '-0.6em !important',
            transformOrigin: 'right !important',
          },
        },
      },
      MuiPaper: {
        defaultProps: {
          elevation: 3,
        },
        styleOverrides: {
          root: {
            background: MainContentColor,
          },
        },
      },
      MuiTooltip: {
        defaultProps: {
          disableInteractive: true,
          enterDelay: 1000,
        },
        styleOverrides: {
          tooltip: {
            fontSize: '1rem',
            maxWidth: 200,
          },
        },
      },
      MuiSelect: {
        defaultProps: {
          variant: 'standard',
        },
        styleOverrides: {
          select: {
            minHeight: 'unset',
            overflow: 'hidden',
            paddingTop: '8px !important',
            paddingBottom: '0 !important',
            fontWeight: 200,
            fontSize: '1rem',
            lineHeight: '1rem',
          },
        },
      },
      MuiCssBaseline: {
        defaultProps: {
          enableColorScheme: true,
        },
        styleOverrides: {
          '*': {
            '&::-webkit-scrollbar': {
              height: '4px',
              width: '4px',
            },
            '&::-webkit-scrollbar-thumb': {
              background: 'rgba(128, 128, 128, 0.5)',
              borderRadius: '4px',
            },
            '&::-webkit-scrollbar-thumb:hover': {
              background: 'rgba(128, 128, 128, 0.8)',
            },
            '&::-webkit-scrollbar-track': {
              background: 'transparent',
            },
          },
          body: {
            '&::-webkit-scrollbar': {
              height: '6px',
              width: '6px',
            },
            '&::-webkit-scrollbar-thumb': {
              borderRadius: '6px',
            },
          },
        },
      },
    },
  });

export const theme = createAppTheme();

/*styleOverrides: {
  '*': {
    '&::-webkit-scrollbar': {
      '&-thumb': {
        background: colors.darkNight[400].color,
          borderRadius: '4px',
      },
      '&-track': {
        background: 'inherit',
      },
      height: '4px',
        width: '4px',
    },
  },
  body: {
    '&::-webkit-scrollbar': {
      '&-thumb': {
        borderRadius: '6px',
      },
      height: '6px',
        width: '6px',
    },
  },
},*/
