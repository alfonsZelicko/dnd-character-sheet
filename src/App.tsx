import { CssBaseline, GlobalStyles, ThemeProvider } from '@mui/material';
import { useAtomValue } from 'jotai';
import { SnackbarProvider } from 'notistack';
import React, { useMemo } from 'react';
import { BrowserRouter } from 'react-router-dom';
import { CustomSnackbar } from './components';
import { MainContainer } from './pages';
import { createAppTheme } from './utils';
import { themeColorsAtom } from './utils/colors';

export const App = () => {
  const colors = useAtomValue(themeColorsAtom);
  const theme = useMemo(() => createAppTheme(colors.main), [colors.main]);

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <GlobalStyles
        styles={{
          ':root': {
            '--app-main-color': colors.main,
            '--app-content-color': colors.content,
            '--app-input-color': colors.input,
          },
          '.control-arrow': { display: 'none' },
          '.slider': { all: 'unset' },
          body: {
            userSelect: 'none',
          },
          html: {
            scrollbarGutter: 'stable',
          },
          'input, textarea': {
            userSelect: 'text',
          },
        }}
      />
      <SnackbarProvider
        anchorOrigin={{ vertical: 'top', horizontal: 'right' }}
        maxSnack={8}
        style={{ fontSize: '1.3rem', fontWeight: 200 }}
        Components={{
          custom: CustomSnackbar,
        }}
      >
        <BrowserRouter>
          <MainContainer />
        </BrowserRouter>
      </SnackbarProvider>
    </ThemeProvider>
  );
};

export default App;
