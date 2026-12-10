import { createTheme } from '@mui/material/styles';

// Undead World — dark, post-apocalyptic palette
// Accent crimson: danger/blood; secondary toxic green: infection/radiation
const theme = createTheme({
  palette: {
    mode: 'dark',
    primary: {
      main: '#8b0000',      // dark blood red — primary actions
      light: '#b32424',
      dark: '#5c0000',
    },
    secondary: {
      main: '#4caf50',      // toxic green — infection/radiation accents
      dark: '#2e7d32',
    },
    background: {
      default: '#121212',   // near-black canvas
      paper: '#1e1e1e',     // cards/surfaces
    },
    text: {
      primary: '#e0e0e0',
      secondary: '#9e9e9e',
    },
    error: { main: '#ff5252' },
    warning: { main: '#ffa726' },
    success: { main: '#66bb6a' },
  },
  typography: {
    fontFamily: '"Roboto", "Helvetica", "Arial", sans-serif',
    h4: { fontWeight: 700, letterSpacing: '0.02em' },
    h6: { fontWeight: 600 },
  },
  shape: { borderRadius: 4 },   // sharper corners = harsher world feel
});

export default theme;