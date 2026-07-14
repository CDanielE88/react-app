import { createTheme } from '@mui/material/styles'

// Shared 3:1+ contrast border color, reused anywhere a UI component
// border needs to meet WCAG 1.4.11 (the generic `divider` token does not).
export const strongBorder = { light: '#767179', dark: '#6b6f7d' }

// Palette values are chosen to meet WCAG AA contrast (4.5:1+) for text
// and 3:1+ for UI component borders, in both light and dark mode.
export function createAppTheme(prefersDarkMode) {
  const mode = prefersDarkMode ? 'dark' : 'light'
  return createTheme({
    palette: {
      mode: prefersDarkMode ? 'dark' : 'light',
      background: {
        default: prefersDarkMode ? '#16171d' : '#ffffff',
        paper: prefersDarkMode ? '#1f2028' : '#ffffff',
      },
      text: {
        primary: prefersDarkMode ? '#f3f4f6' : '#1a1a1f',
        secondary: prefersDarkMode ? '#d5d7de' : '#454149',
      },
      primary: {
        main: prefersDarkMode ? '#c084fc' : '#6d28d9',
        contrastText: prefersDarkMode ? '#180a2e' : '#ffffff',
      },
      divider: prefersDarkMode ? '#454854' : '#c7c6cb',
    },
    typography: {
      fontFamily: 'system-ui, "Segoe UI", Roboto, sans-serif',
    },
    components: {
      MuiOutlinedInput: {
        styleOverrides: {
          root: {
            '& .MuiOutlinedInput-notchedOutline': {
              borderColor: strongBorder[mode],
            },
            '&:hover .MuiOutlinedInput-notchedOutline': {
              borderColor: prefersDarkMode ? '#9599a6' : '#454149',
            },
          },
        },
      },
      MuiInputLabel: {
        styleOverrides: {
          root: {
            color: prefersDarkMode ? '#d5d7de' : '#454149',
          },
        },
      },
      MuiListItemButton: {
        styleOverrides: {
          root: {
            '&.Mui-selected': {
              backgroundColor: prefersDarkMode
                ? 'rgba(192, 132, 252, 0.24)'
                : 'rgba(109, 40, 217, 0.12)',
            },
          },
        },
      },
    },
  })
}
