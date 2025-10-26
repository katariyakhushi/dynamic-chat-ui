import React from 'react';
import { Box, Typography, IconButton, Avatar, Paper } from '@mui/material';
import { Share as ShareIcon, HelpOutline as HelpIcon, Add as AddIcon, ArrowBack as ArrowBackIcon, KeyboardArrowDown as ArrowDownIcon, Settings as SettingsIcon } from '@mui/icons-material';
import { useChat } from '../context/ChatContext';
import SuggestionCards from './SuggestionCards';
import MessageInput from './MessageInput';

const ChatInterface = () => {
  // const isMobile = useMediaQuery((theme) => theme.breakpoints.down('md'));
  
  const {
    state: { chats, currentChatId, isNewChat },
    createNewChat,
    sendMessage
  } = useChat();

  const currentChat = chats.find(chat => chat.id === currentChatId);

  const handleSuggestionClick = (suggestion) => {
    // Send the suggestion as a message
    sendMessage(suggestion);
  };

  const handleNewChat = () => {
    createNewChat();
  };

  const handleBackToNewChat = () => {
    createNewChat();
  };

  return (
    <Box sx={{ 
      display: 'flex', 
      flexDirection: 'column', 
      height: '100vh',
      backgroundColor: '#f5f5f5'
    }}>
      {/* Header */}
      <Box sx={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        p: 2,
        backgroundColor: 'white',
        borderBottom: '1px solid #e0e0e0'
      }}>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
          {!isNewChat && (
            <IconButton onClick={handleBackToNewChat} size="small">
              <ArrowBackIcon />
            </IconButton>
          )}
          <SettingsIcon sx={{ color: 'text.secondary' }} />
          <Typography variant="h6" sx={{ fontWeight: 'bold' }}>
            ChatGPT 4
          </Typography>
          <ArrowDownIcon sx={{ color: 'text.secondary' }} />
        </Box>
        
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
          <IconButton size="small">
            <ShareIcon />
          </IconButton>
          <IconButton size="small">
            <HelpIcon />
          </IconButton>
          <Box
            onClick={handleNewChat}
            sx={{
              display: 'flex',
              alignItems: 'center',
              gap: 1,
              backgroundColor: '#1976d2',
              color: 'white',
              px: 2,
              py: 1,
              borderRadius: 2,
              cursor: 'pointer',
              '&:hover': {
                backgroundColor: '#1565c0',
              },
            }}
          >
            <AddIcon fontSize="small" />
            <Typography variant="body2" sx={{ fontWeight: 'medium' }}>
              New Chat
            </Typography>
          </Box>
        </Box>
      </Box>

      {/* Main Content */}
      <Box sx={{ 
        flex: 1, 
        overflow: 'auto',
        display: 'flex',
        flexDirection: 'column'
      }}>
        {isNewChat ? (
          /* New Chat Screen */
          <Box sx={{
            flex: 1,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            p: 4,
            maxWidth: '800px',
            mx: 'auto',
            width: '100%'
          }}>
            {/* Welcome Message */}
            <Box sx={{ textAlign: 'center', mb: 4 }}>
              <Typography variant="h3" sx={{ 
                fontWeight: 'bold', 
                mb: 2,
                fontSize: { xs: '2rem', md: '3rem' }
              }}>
                👋 Hi Laurence!
              </Typography>
              <Typography variant="h4" sx={{ 
                fontWeight: 'bold',
                color: 'text.secondary',
                fontSize: { xs: '1.5rem', md: '2rem' }
              }}>
                What do you want to learn today?
              </Typography>
            </Box>

            {/* Suggestion Cards */}
            <SuggestionCards onSuggestionClick={handleSuggestionClick} />
          </Box>
        ) : (
          /* Active Chat Screen */
          <Box sx={{ 
            flex: 1, 
            display: 'flex', 
            flexDirection: 'column',
            maxWidth: '800px',
            mx: 'auto',
            width: '100%'
          }}>
            {/* Messages */}
            <Box sx={{ flex: 1, overflow: 'auto', p: 2 }}>
              {currentChat?.messages.map((message) => (
                <Box
                  key={message.id}
                  sx={{
                    display: 'flex',
                    mb: 3,
                    justifyContent: message.sender === 'user' ? 'flex-end' : 'flex-start'
                  }}
                >
                  <Box sx={{ display: 'flex', alignItems: 'flex-start', gap: 1, maxWidth: '80%' }}>
                    {message.sender === 'assistant' && (
                      <Avatar sx={{ 
                        width: 32, 
                        height: 32, 
                        backgroundColor: '#1976d2',
                        fontSize: '14px'
                      }}>
                        AI
                      </Avatar>
                    )}
                    
                    <Paper
                      sx={{
                        p: 2,
                        backgroundColor: message.sender === 'user' ? '#1976d2' : '#f5f5f5',
                        color: message.sender === 'user' ? 'white' : 'text.primary',
                        borderRadius: 2,
                        wordBreak: 'break-word'
                      }}
                    >
                      <Typography variant="body1">
                        {message.content}
                      </Typography>
                      
                      {/* Show attachments if any */}
                      {message.attachments && message.attachments.length > 0 && (
                        <Box sx={{ mt: 1 }}>
                          {message.attachments.map((file, index) => (
                            <Box key={index} sx={{ 
                              display: 'flex', 
                              alignItems: 'center', 
                              gap: 1,
                              mt: 1,
                              p: 1,
                              backgroundColor: message.sender === 'user' ? 'rgba(255,255,255,0.2)' : '#e0e0e0',
                              borderRadius: 1
                            }}>
                              <Typography variant="caption">
                                📎 {file.name}
                              </Typography>
                            </Box>
                          ))}
                        </Box>
                      )}
                    </Paper>
                    
                    {message.sender === 'user' && (
                      <Avatar sx={{ 
                        width: 32, 
                        height: 32, 
                        backgroundColor: '#9c27b0',
                        fontSize: '14px'
                      }}>
                        L
                      </Avatar>
                    )}
                  </Box>
                </Box>
              ))}
            </Box>
          </Box>
        )}
      </Box>

      {/* Message Input */}
      <Box sx={{ p: 2, backgroundColor: 'white', borderTop: '1px solid #e0e0e0' }}>
        <MessageInput />
      </Box>
    </Box>
  );
};

export default ChatInterface;
