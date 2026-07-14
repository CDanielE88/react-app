import { useMemo, useState } from 'react'
import useMediaQuery from '@mui/material/useMediaQuery'
import { ThemeProvider } from '@mui/material/styles'
import Box from '@mui/material/Box'
import AppBar from '@mui/material/AppBar'
import Toolbar from '@mui/material/Toolbar'
import IconButton from '@mui/material/IconButton'
import Typography from '@mui/material/Typography'
import MenuIcon from '@mui/icons-material/Menu'
import Sidebar from './components/Sidebar.jsx'
import InfoView from './views/InfoView.jsx'
import ClaudeView from './views/ClaudeView.jsx'
import GroupsView from './views/GroupsView.jsx'
import { createAppTheme } from './theme.js'

const VIEWS = {
  info: InfoView,
  claude: ClaudeView,
  groups: GroupsView,
}

const TAB_LABELS = {
  info: 'Info',
  claude: 'Claude',
  groups: 'Groups',
}

function App() {
  const [selectedTab, setSelectedTab] = useState('info')
  const [mobileOpen, setMobileOpen] = useState(false)
  const prefersDarkMode = useMediaQuery('(prefers-color-scheme: dark)')
  const theme = useMemo(() => createAppTheme(prefersDarkMode), [prefersDarkMode])
  const isMobile = useMediaQuery(theme.breakpoints.down('sm'))
  const ActiveView = VIEWS[selectedTab]

  return (
    <ThemeProvider theme={theme}>
      <Box sx={{ display: 'flex' }}>
        {isMobile && (
          <AppBar position="fixed" sx={{ zIndex: (t) => t.zIndex.drawer + 1 }}>
            <Toolbar>
              <IconButton
                color="inherit"
                edge="start"
                aria-label="Open navigation menu"
                onClick={() => setMobileOpen(true)}
              >
                <MenuIcon />
              </IconButton>
              <Typography variant="h6" noWrap component="div" sx={{ ml: 1 }}>
                {TAB_LABELS[selectedTab]}
              </Typography>
            </Toolbar>
          </AppBar>
        )}
        <Sidebar
          selected={selectedTab}
          onSelect={setSelectedTab}
          mobileOpen={mobileOpen}
          onMobileClose={() => setMobileOpen(false)}
        />
        <Box component="main" sx={{ flexGrow: 1, minWidth: 0 }}>
          {isMobile && <Toolbar />}
          <ActiveView />
        </Box>
      </Box>
    </ThemeProvider>
  )
}

export default App
