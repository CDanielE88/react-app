import Box from '@mui/material/Box'
import Drawer from '@mui/material/Drawer'
import List from '@mui/material/List'
import ListItemButton from '@mui/material/ListItemButton'
import ListItemIcon from '@mui/material/ListItemIcon'
import ListItemText from '@mui/material/ListItemText'
import useMediaQuery from '@mui/material/useMediaQuery'
import { useTheme } from '@mui/material/styles'
import InfoOutlinedIcon from '@mui/icons-material/InfoOutlined'
import SmartToyOutlinedIcon from '@mui/icons-material/SmartToyOutlined'
import GroupsOutlinedIcon from '@mui/icons-material/GroupsOutlined'

export const DRAWER_WIDTH = 240

const NAV_ITEMS = [
  { key: 'info', label: 'Info', icon: <InfoOutlinedIcon /> },
  { key: 'claude', label: 'Claude', icon: <SmartToyOutlinedIcon /> },
  { key: 'groups', label: 'Groups', icon: <GroupsOutlinedIcon /> },
]

function Sidebar({ selected, onSelect, mobileOpen, onMobileClose }) {
  const theme = useTheme()
  const isMobile = useMediaQuery(theme.breakpoints.down('sm'))

  const handleSelect = (key) => {
    onSelect(key)
    if (isMobile) onMobileClose()
  }

  const navContent = (
    <Box component="nav" aria-label="Main navigation">
      <List>
        {NAV_ITEMS.map((item) => (
          <ListItemButton
            key={item.key}
            selected={selected === item.key}
            aria-current={selected === item.key ? 'page' : undefined}
            onClick={() => handleSelect(item.key)}
          >
            <ListItemIcon>{item.icon}</ListItemIcon>
            <ListItemText primary={item.label} />
          </ListItemButton>
        ))}
      </List>
    </Box>
  )

  return (
    <Drawer
      variant={isMobile ? 'temporary' : 'permanent'}
      anchor="left"
      open={isMobile ? mobileOpen : true}
      onClose={onMobileClose}
      ModalProps={isMobile ? { keepMounted: true } : undefined}
      sx={{
        width: { sm: DRAWER_WIDTH },
        flexShrink: { sm: 0 },
        '& .MuiDrawer-paper': {
          width: DRAWER_WIDTH,
          boxSizing: 'border-box',
        },
      }}
    >
      {navContent}
    </Drawer>
  )
}

export default Sidebar
