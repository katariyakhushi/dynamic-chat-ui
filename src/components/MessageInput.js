import React, { useState, useRef, useCallback } from 'react';
import { Box, TextField, IconButton, Typography, Paper } from '@mui/material';
import {
  AttachFile as AttachFileIcon,
  CameraAlt as CameraIcon,
  Send as SendIcon,
  Add as AddIcon,
  Delete as DeleteIcon,
} from '@mui/icons-material';
import { useChat } from '../context/ChatContext';

const MessageInput = () => {
  const [message, setMessage] = useState('');
  const [showAttachments, setShowAttachments] = useState(false);
  const [isDragOver, setIsDragOver] = useState(false);
  const fileInputRef = useRef(null);
  
  const {
    state: { attachedFiles },
    addAttachment,
    removeAttachment,
    clearAttachments,
    sendMessage
  } = useChat();

  // Add some sample files for demonstration
  React.useEffect(() => {
    if (attachedFiles.length === 0) {
      // Create sample files for demonstration
      const sampleFiles = [
        new File(['Sample content 1'], 'document.docx', { type: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document' }),
        new File(['Sample content 2'], 'document.docx', { type: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document' }),
        new File(['Sample content 3'], 'document.docx', { type: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document' }),
      ];
      sampleFiles.forEach(file => addAttachment(file));
    }
  }, [addAttachment, attachedFiles.length]);

  const handleSendMessage = () => {
    if (message.trim() || attachedFiles.length > 0) {
      sendMessage(message.trim(), attachedFiles);
      setMessage('');
      clearAttachments();
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  const handleFileSelect = useCallback((files) => {
    if (files) {
      Array.from(files).forEach(file => {
        addAttachment(file);
      });
    }
  }, [addAttachment]);

  const handleDragOver = useCallback((e) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragOver(true);
  }, []);

  const handleDragLeave = useCallback((e) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragOver(false);
  }, []);

  const handleDrop = useCallback((e) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragOver(false);
    
    const files = e.dataTransfer.files;
    handleFileSelect(files);
  }, [handleFileSelect]);

  const handlePaste = useCallback((e) => {
    const items = e.clipboardData.items;
    const files = [];
    
    for (let i = 0; i < items.length; i++) {
      const item = items[i];
      if (item.kind === 'file') {
        const file = item.getAsFile();
        if (file) {
          files.push(file);
        }
      }
    }
    
    if (files.length > 0) {
      files.forEach(file => addAttachment(file));
    }
  }, [addAttachment]);


  return (
    <Box sx={{ position: 'relative' }}>
      {/* Attached Files Popup */}
      {showAttachments && (
        <>
          {/* Background Blur Overlay */}
          <Box
            sx={{
              position: 'fixed',
              top: 0,
              left: 0,
              right: 0,
              bottom: 0,
              backgroundColor: 'rgba(0, 0, 0, 0.2)',
              backdropFilter: 'blur(8px)',
              zIndex: 999,
            }}
            onClick={() => setShowAttachments(false)}
          />
          
          <Paper
            sx={{
              position: 'absolute',
              bottom: '100%',
              left: 0,
              width: 300,
              mb: 1,
              p: 2,
              maxHeight: 200,
              overflow: 'auto',
              boxShadow: 3,
              zIndex: 1000,
              backgroundColor: '#f8f9fa',
              borderRadius: 2,
              border: '1px solid #e0e0e0',
            }}
          >
          <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
            <Typography variant="subtitle2" sx={{ fontWeight: 'bold', color: '#333' }}>
              Attached Files
            </Typography>
            <Box sx={{ display: 'flex', gap: 1 }}>
              <IconButton
                size="small"
                onClick={clearAttachments}
                sx={{ 
                  color: '#1976d2',
                  backgroundColor: 'white',
                  border: '1px solid #e0e0e0',
                  borderRadius: '50%',
                  width: 32,
                  height: 32,
                  '&:hover': { 
                    backgroundColor: '#f5f5f5',
                    borderColor: '#1976d2'
                  }
                }}
              >
                <DeleteIcon fontSize="small" />
              </IconButton>
              <Box
                onClick={() => fileInputRef.current?.click()}
                sx={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 0.5,
                  px: 1.5,
                  py: 0.5,
                  backgroundColor: 'white',
                  color: '#1976d2',
                  borderRadius: 3,
                  border: '1px solid #e0e0e0',
                  cursor: 'pointer',
                  fontSize: '12px',
                  fontWeight: 'medium',
                  '&:hover': {
                    backgroundColor: '#f5f5f5',
                    borderColor: '#1976d2',
                  },
                }}
              >
                <AddIcon fontSize="small" />
                <Typography variant="caption" sx={{ fontSize: '12px', color: '#1976d2' }}>
                  Add
                </Typography>
              </Box>
            </Box>
          </Box>
          
          {attachedFiles.length > 0 ? (
            <Box>
              {attachedFiles.map((file, index) => (
                <Box
                  key={index}
                  sx={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: 1,
                    py: 1,
                    borderBottom: index < attachedFiles.length - 1 ? '1px solid #e0e0e0' : 'none',
                  }}
                >
                  <AttachFileIcon sx={{ color: '#666', fontSize: '16px' }} />
                  <Typography variant="body2" sx={{ flex: 1, color: '#333', fontSize: '14px' }}>
                    {file.name}
                  </Typography>
                  {index === attachedFiles.length - 1 && (
                    <Typography variant="caption" sx={{ color: '#1976d2', fontSize: '12px', mr: 1 }}>
                      12%
                    </Typography>
                  )}
                  <IconButton
                    size="small"
                    onClick={() => removeAttachment(index)}
                    sx={{ 
                      color: '#666',
                      '&:hover': { backgroundColor: '#e0e0e0' }
                    }}
                  >
                    <Typography sx={{ fontSize: '16px', fontWeight: 'bold' }}>-</Typography>
                  </IconButton>
                </Box>
              ))}
            </Box>
          ) : (
            <Typography variant="body2" color="text.secondary" sx={{ textAlign: 'center', py: 2 }}>
              No files attached
            </Typography>
          )}
        </Paper>
        </>
      )}

      {/* Main Input Area */}
      <Box
        sx={{
          display: 'flex',
          alignItems: 'flex-end',
          gap: 1,
          p: 2,
          backgroundColor: isDragOver ? '#f0f8ff' : 'white',
          borderRadius: 2,
          border: isDragOver ? '2px dashed #1976d2' : '1px solid #e0e0e0',
          transition: 'all 0.2s ease',
          position: 'relative',
        }}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
      >
        {/* Drag Overlay */}
        {isDragOver && (
          <Box
            sx={{
              position: 'absolute',
              top: 0,
              left: 0,
              right: 0,
              bottom: 0,
              backgroundColor: 'rgba(25, 118, 211, 0.1)',
              borderRadius: 2,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              zIndex: 1,
            }}
          >
            <Typography variant="h6" sx={{ color: '#1976d2', fontWeight: 'bold' }}>
              Drop files here to attach
            </Typography>
          </Box>
        )}
        <TextField
          fullWidth
          multiline
          maxRows={4}
          placeholder={isDragOver ? "Drop files here..." : "Ask me a question..."}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          onKeyPress={handleKeyPress}
          onPaste={handlePaste}
          disabled={isDragOver}
          sx={{
            '& .MuiOutlinedInput-root': {
              border: 'none',
              backgroundColor: isDragOver ? 'transparent' : 'transparent',
              '& fieldset': {
                border: 'none',
              },
              '&:hover fieldset': {
                border: 'none',
              },
              '&.Mui-focused fieldset': {
                border: 'none',
              },
            },
          }}
        />
        
        <IconButton
          onClick={handleSendMessage}
          disabled={!message.trim() && attachedFiles.length === 0}
          sx={{
            backgroundColor: '#1976d2',
            color: 'white',
            '&:hover': {
              backgroundColor: '#1565c0',
            },
            '&:disabled': {
              backgroundColor: '#e0e0e0',
              color: 'text.secondary',
            },
          }}
        >
          <SendIcon fontSize="small" />
        </IconButton>
      </Box>

      {/* Character Count and Action Icons */}
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mt: 1, px: 2 }}>
        <Box sx={{ display: 'flex', gap: 1 }}>
          <IconButton 
            size="small" 
            onClick={() => setShowAttachments(!showAttachments)}
            sx={{ 
              color: showAttachments ? '#1976d2' : 'text.secondary',
              '&:hover': { backgroundColor: '#f0f0f0' }
            }}
          >
            <AttachFileIcon fontSize="small" />
          </IconButton>
          <IconButton size="small" sx={{ color: 'text.secondary', '&:hover': { backgroundColor: '#f0f0f0' } }}>
            <CameraIcon fontSize="small" />
          </IconButton>
        </Box>
        
        <Typography variant="caption" color="text.secondary">
          {message.length}/1000
        </Typography>
      </Box>

      {/* Hidden File Input */}
      <input
        ref={fileInputRef}
        type="file"
        multiple
        style={{ display: 'none' }}
        onChange={(e) => handleFileSelect(e.target.files)}
      />
    </Box>
  );
};

export default MessageInput;
