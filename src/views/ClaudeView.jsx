import Box from '@mui/material/Box'
import Typography from '@mui/material/Typography'
import List from '@mui/material/List'
import ListItemButton from '@mui/material/ListItemButton'
import ListItemIcon from '@mui/material/ListItemIcon'
import ListItemText from '@mui/material/ListItemText'
import MenuBookOutlinedIcon from '@mui/icons-material/MenuBookOutlined'
import SchoolOutlinedIcon from '@mui/icons-material/SchoolOutlined'
import OpenInNewOutlinedIcon from '@mui/icons-material/OpenInNewOutlined'
import { strongBorder } from '../theme.js'

const LINKS = [
  {
    label: 'Claude Documentation',
    description: 'Guides, API reference, and best practices for building with Claude.',
    href: 'https://docs.claude.com/en/docs/overview',
    icon: <MenuBookOutlinedIcon />,
  },
  {
    label: 'Anthropic Academy',
    description: 'Free, self-paced courses on Claude, the API, MCP, and Claude Code.',
    href: 'https://anthropic.skilljar.com/',
    icon: <SchoolOutlinedIcon />,
  },
]

function ClaudeView() {
  return (
    <Box sx={{ p: 4, maxWidth: 600 }}>
      <Typography variant="h4" component="h1" gutterBottom>
        Claude
      </Typography>
      <Typography color="text.secondary" sx={{ mb: 3 }}>
        Jump to official Anthropic resources.
      </Typography>
      <List>
        {LINKS.map((link) => (
          <ListItemButton
            key={link.href}
            component="a"
            href={link.href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${link.label} (opens in new tab). ${link.description}`}
            sx={{
              borderRadius: 1,
              mb: 1,
              border: 1,
              borderColor: (theme) => strongBorder[theme.palette.mode],
            }}
          >
            <ListItemIcon>{link.icon}</ListItemIcon>
            <ListItemText primary={link.label} secondary={link.description} />
            <OpenInNewOutlinedIcon
              fontSize="small"
              aria-hidden="true"
              sx={{ color: 'text.secondary', ml: 1, flexShrink: 0 }}
            />
          </ListItemButton>
        ))}
      </List>
    </Box>
  )
}

export default ClaudeView
