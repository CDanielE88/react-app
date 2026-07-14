import { useState, Fragment } from 'react'
import Box from '@mui/material/Box'
import Stack from '@mui/material/Stack'
import TextField from '@mui/material/TextField'
import Button from '@mui/material/Button'
import List from '@mui/material/List'
import ListItem from '@mui/material/ListItem'
import ListItemText from '@mui/material/ListItemText'
import IconButton from '@mui/material/IconButton'
import Typography from '@mui/material/Typography'
import Divider from '@mui/material/Divider'
import DeleteIcon from '@mui/icons-material/Delete'
import { useLocalStorage } from '../hooks/useLocalStorage.js'

function GroupsView() {
  const [groups, setGroups] = useLocalStorage('groups', [])
  const [name, setName] = useState('')
  const [description, setDescription] = useState('')

  const handleAdd = (e) => {
    e.preventDefault()
    const trimmedName = name.trim()
    if (!trimmedName) return

    setGroups([
      ...groups,
      {
        id: crypto.randomUUID(),
        name: trimmedName,
        description: description.trim(),
        createdAt: new Date().toISOString(),
      },
    ])
    setName('')
    setDescription('')
  }

  const handleDelete = (id) => {
    setGroups(groups.filter((group) => group.id !== id))
  }

  const showNameError = name.trim() === '' && name !== ''

  return (
    <Box sx={{ p: { xs: 2, sm: 4 }, maxWidth: 600 }}>
      <Typography variant="h4" component="h1" gutterBottom>
        Groups
      </Typography>

      <Box component="form" onSubmit={handleAdd} noValidate>
        <Stack spacing={2} sx={{ mb: 4 }}>
          <TextField
            label="Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
            error={showNameError}
            helperText={showNameError ? 'Name cannot be blank' : ' '}
          />
          <TextField
            label="Description"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            multiline
            minRows={2}
          />
          <Button type="submit" variant="contained" disabled={name.trim() === ''}>
            Add
          </Button>
        </Stack>
      </Box>

      {groups.length === 0 ? (
        <Typography color="text.secondary">No groups yet</Typography>
      ) : (
        <List>
          {groups.map((group, index) => (
            <Fragment key={group.id}>
              {index > 0 && <Divider component="li" />}
              <ListItem
                secondaryAction={
                  <IconButton
                    edge="end"
                    aria-label={`Delete group ${group.name}`}
                    onClick={() => handleDelete(group.id)}
                  >
                    <DeleteIcon />
                  </IconButton>
                }
              >
                <ListItemText
                  primary={group.name}
                  slotProps={{ secondary: { component: 'div' } }}
                  secondary={
                    <>
                      {group.description && (
                        <Typography variant="body2" color="text.secondary">
                          {group.description}
                        </Typography>
                      )}
                      <Typography variant="caption" color="text.secondary">
                        {new Date(group.createdAt).toLocaleString()}
                      </Typography>
                    </>
                  }
                />
              </ListItem>
            </Fragment>
          ))}
        </List>
      )}
    </Box>
  )
}

export default GroupsView
