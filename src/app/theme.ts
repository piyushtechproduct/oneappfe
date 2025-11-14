import { createTheme } from '@mui/material/styles';

const theme = createTheme({
  palette: {
    primary: {
      main: '#1976d2', // POS++ blue accent
    },
  },
  typography: {
    fontFamily: 'Roboto, Arial, sans-serif',
    fontSize: 16, // sensible touch UI base size
  },
  components: {
    MuiButton: {
      styleOverrides: {
        root: {
          minHeight: 48, // large touch target
          minWidth: 48,
        },
      },
    },
    MuiIconButton: {
      styleOverrides: {
        root: {
          minHeight: 48,
          minWidth: 48,
        },
      },
    },
  },
});

export default theme;
