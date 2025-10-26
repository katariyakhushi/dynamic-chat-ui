import React from 'react';
import { Box, Card, CardContent, Typography } from '@mui/material';
import { AutoAwesome as StarIcon } from '@mui/icons-material';

const SuggestionCard = ({ text, onClick, isHighlighted = false }) => {

  return (
    <Card
      onClick={onClick}
      sx={{
        cursor: 'pointer',
        borderRadius: 2,
        border: '1px solid #e0e0e0',
        backgroundColor: isHighlighted ? '#f8f9ff' : 'white',
        transition: 'all 0.2s ease',
        '&:hover': {
          borderColor: '#1976d2',
          backgroundColor: '#f8f9ff',
          transform: 'translateY(-2px)',
          boxShadow: '0 4px 12px rgba(25, 118, 211, 0.15)',
        },
      }}
    >
      <CardContent sx={{ p: 2 }}>
        <Box sx={{ display: 'flex', alignItems: 'flex-start' }}>
          <StarIcon
            sx={{
              color: isHighlighted ? '#1976d2' : '#9c27b0',
              fontSize: 20,
              mr: 1.5,
              mt: 0.5,
            }}
          />
          <Typography
            variant="body2"
            sx={{
              fontSize: '14px',
              lineHeight: 1.5,
              color: 'text.primary',
            }}
          >
            {text}
          </Typography>
        </Box>
      </CardContent>
    </Card>
  );
};

const SuggestionCards = ({ onSuggestionClick }) => {
  const suggestions = [
    "Give me a concise summary of this meeting transcript",
    "Write a product description for a minimalist smartwatch",
    "Provide a polite response to a customer asking for a refund"
  ];

  return (
    <Box
      sx={{
        display: 'flex',
        gap: 2,
        flexWrap: 'wrap',
        justifyContent: 'center',
        mb: 4,
      }}
    >
      {suggestions.map((suggestion, index) => (
        <Box key={index} sx={{ flex: '1 1 300px', minWidth: '280px', maxWidth: '400px' }}>
          <SuggestionCard
            text={suggestion}
            onClick={() => onSuggestionClick(suggestion)}
            isHighlighted={index === 2} // Third card is highlighted as shown in design
          />
        </Box>
      ))}
    </Box>
  );
};

export default SuggestionCards;
