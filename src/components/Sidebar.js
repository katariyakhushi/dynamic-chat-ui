import React, { useState } from 'react';
import { Box, Drawer, List, ListItem, ListItemButton, ListItemIcon, ListItemText, TextField, InputAdornment, Typography, Avatar, IconButton, Card, CardContent, useTheme, useMediaQuery } from '@mui/material';
import { Search as SearchIcon, Home as HomeIcon, LibraryBooks as LibraryIcon, History as HistoryIcon, Explore as ExploreIcon, RocketLaunch as RocketIcon, Delete as DeleteIcon, KeyboardArrowDown as ArrowDownIcon } from '@mui/icons-material';
import { useChat } from '../context/ChatContext';

const drawerWidth = 280;

const Sidebar = () => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));
  const [isCollapsed] = useState(false);
  
  const {
    state: { chats, searchQuery },
    setSearchQuery,
    setCurrentChat,
    deleteChat
  } = useChat();

  const filteredChats = chats.filter(chat =>
    chat.title.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleChatClick = (chatId) => {
    setCurrentChat(chatId);
  };


  const handleDeleteChat = (e, chatId) => {
    e.stopPropagation();
    deleteChat(chatId);
  };

  const sidebarContent = (
    <Box sx={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
      {/* Header */}
      <Box sx={{ p: 2, borderBottom: '1px solid', borderColor: 'divider' }}>
        <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
          <Box
            sx={{
              width: 24,
              height: 24,
              borderRadius: '50%',
              background: 'linear-gradient(45deg, #2196F3, #21CBF3)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              mr: 1
            }}
          >
            <Typography variant="h6" sx={{ color: 'white', fontSize: '14px', fontWeight: 'bold' }}>
              i
            </Typography>
          </Box>
          <Typography variant="h6" sx={{ fontWeight: 'bold', color: '#1976d2' }}>
            Inteliq
          </Typography>
        </Box>
        
        <TextField
          fullWidth
          placeholder="Search for chats..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          InputProps={{
            startAdornment: (
              <InputAdornment position="start">
                <SearchIcon sx={{ color: 'text.secondary' }} />
              </InputAdornment>
            ),
          }}
          sx={{
            '& .MuiOutlinedInput-root': {
              borderRadius: 2,
              backgroundColor: '#f5f5f5',
              '& fieldset': {
                border: 'none',
              },
            },
          }}
        />
      </Box>

      {/* Navigation */}
      <Box sx={{ p: 2 }}>
        <List sx={{ p: 0 }}>
          {[
            { text: 'Home', icon: HomeIcon, shortcut: '⌘H' },
            { text: 'Library', icon: LibraryIcon, shortcut: '⌘T' },
            { text: 'History', icon: HistoryIcon, shortcut: '⌘G' },
            { text: 'Explore', icon: ExploreIcon, shortcut: '⌘L' },
          ].map((item) => (
            <ListItem key={item.text} disablePadding sx={{ mb: 0.5 }}>
              <ListItemButton
                sx={{
                  borderRadius: 1,
                  '&:hover': {
                    backgroundColor: '#f0f0f0',
                  },
                  '&.Mui-selected': {
                    backgroundColor: '#e3f2fd',
                    '&:hover': {
                      backgroundColor: '#e3f2fd',
                    },
                  },
                }}
                selected={item.text === 'Home'}
              >
                <ListItemIcon sx={{ minWidth: 40 }}>
                  <item.icon sx={{ color: item.text === 'Home' ? '#1976d2' : 'text.secondary' }} />
                </ListItemIcon>
                <ListItemText 
                  primary={item.text}
                  primaryTypographyProps={{
                    fontSize: '14px',
                    color: item.text === 'Home' ? '#1976d2' : 'text.primary'
                  }}
                />
                <Typography variant="caption" sx={{ color: 'text.secondary', fontSize: '12px' }}>
                  {item.shortcut}
                </Typography>
              </ListItemButton>
            </ListItem>
          ))}
        </List>
      </Box>

      {/* Recent Chats */}
      <Box sx={{ flex: 1, overflow: 'hidden', display: 'flex', flexDirection: 'column' }}>
        <Box sx={{ px: 2, pb: 1 }}>
          <Typography variant="subtitle2" sx={{ fontWeight: 'bold', color: 'text.secondary' }}>
            Recent Chats
          </Typography>
        </Box>
        
        <Box sx={{ flex: 1, overflow: 'auto', px: 2 }}>
          <List sx={{ p: 0 }}>
            {filteredChats.map((chat) => (
              <ListItem key={chat.id} disablePadding sx={{ mb: 0.5 }}>
                <ListItemButton
                  onClick={() => handleChatClick(chat.id)}
                  sx={{
                    borderRadius: 1,
                    '&:hover': {
                      backgroundColor: '#f0f0f0',
                    },
                  }}
                >
                  <ListItemIcon sx={{ minWidth: 32 }}>
                    <Box
                      sx={{
                        width: 8,
                        height: 8,
                        borderRadius: '50%',
                        backgroundColor: '#1976d2',
                      }}
                    />
                  </ListItemIcon>
                  <ListItemText 
                    primary={chat.title}
                    primaryTypographyProps={{
                      fontSize: '14px',
                      noWrap: true,
                    }}
                  />
                  <IconButton
                    size="small"
                    onClick={(e) => handleDeleteChat(e, chat.id)}
                    sx={{ opacity: 0, '&:hover': { opacity: 1 } }}
                  >
                    <DeleteIcon fontSize="small" />
                  </IconButton>
                </ListItemButton>
              </ListItem>
            ))}
          </List>
          
          {filteredChats.length > 0 && (
            <Typography
              variant="body2"
              sx={{
                color: '#1976d2',
                cursor: 'pointer',
                mt: 1,
                '&:hover': { textDecoration: 'underline' }
              }}
            >
              View All →
            </Typography>
          )}
        </Box>
      </Box>

      {/* Try Pro Card */}
      <Box sx={{ p: 2 }}>
        <Card
          sx={{
            background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
            color: 'white',
            borderRadius: 2,
          }}
        >
          <CardContent sx={{ p: 2, '&:last-child': { pb: 2 } }}>
            <Box sx={{ display: 'flex', alignItems: 'center', mb: 1 }}>
              <RocketIcon sx={{ mr: 1 }} />
              <Typography variant="subtitle2" sx={{ fontWeight: 'bold' }}>
                Try Pro!
              </Typography>
            </Box>
            <Typography variant="body2" sx={{ opacity: 0.9 }}>
              Upgrade for smarter AI and more...
            </Typography>
          </CardContent>
        </Card>
      </Box>

      {/* User Profile */}
      <Box sx={{ p: 2, borderTop: '1px solid', borderColor: 'divider' }}>
        <Box sx={{ display: 'flex', alignItems: 'center' }}>
          <Avatar sx={{ width: 32, height: 32, mr: 1 }}>
            <Typography variant="body2">L</Typography>
          </Avatar>
          <Typography variant="body2" sx={{ flex: 1 }}>
            Lawrence Cruz
          </Typography>
          <ArrowDownIcon fontSize="small" sx={{ color: 'text.secondary' }} />
        </Box>
      </Box>
    </Box>
  );

  if (isMobile) {
    return (
      <Drawer
        variant="temporary"
        open={false}
        ModalProps={{
          keepMounted: true,
        }}
        sx={{
          '& .MuiDrawer-paper': {
            boxSizing: 'border-box',
            width: drawerWidth,
          },
        }}
      >
        {sidebarContent}
      </Drawer>
    );
  }

  return (
    <Drawer
      variant="permanent"
      sx={{
        width: isCollapsed ? 60 : drawerWidth,
        flexShrink: 0,
        '& .MuiDrawer-paper': {
          width: isCollapsed ? 60 : drawerWidth,
          boxSizing: 'border-box',
          transition: 'width 0.3s ease',
        },
      }}
    >
      {sidebarContent}
    </Drawer>
  );
};

export default Sidebar;
