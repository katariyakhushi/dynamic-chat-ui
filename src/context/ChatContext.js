import React, { createContext, useContext, useReducer } from 'react';

// Sample initial data
const sampleChats = [
  {
    id: '1',
    title: 'Write a Shakespearean sonnet about a cat that...',
    messages: [
      {
        id: '1-1',
        content: 'Write a Shakespearean sonnet about a cat that learned to code',
        sender: 'user',
        timestamp: new Date('2024-01-15T10:30:00'),
      },
      {
        id: '1-2',
        content: "I'm a placeholder assistant response. This is where the AI would respond to your message!",
        sender: 'assistant',
        timestamp: new Date('2024-01-15T10:30:30'),
      }
    ],
    createdAt: new Date('2024-01-15T10:30:00'),
  },
  {
    id: '2',
    title: 'Renewable Energy Trends',
    messages: [
      {
        id: '2-1',
        content: 'What are the latest trends in renewable energy?',
        sender: 'user',
        timestamp: new Date('2024-01-14T14:20:00'),
      },
      {
        id: '2-2',
        content: "I'm a placeholder assistant response. This is where the AI would respond to your message!",
        sender: 'assistant',
        timestamp: new Date('2024-01-14T14:20:30'),
      }
    ],
    createdAt: new Date('2024-01-14T14:20:00'),
  },
  {
    id: '3',
    title: 'What if oxygen was actually a hallucinogen, and...',
    messages: [
      {
        id: '3-1',
        content: 'What if oxygen was actually a hallucinogen, and we\'re all just tripping?',
        sender: 'user',
        timestamp: new Date('2024-01-13T16:45:00'),
      },
      {
        id: '3-2',
        content: "I'm a placeholder assistant response. This is where the AI would respond to your message!",
        sender: 'assistant',
        timestamp: new Date('2024-01-13T16:45:30'),
      }
    ],
    createdAt: new Date('2024-01-13T16:45:00'),
  }
];

const initialState = {
  chats: sampleChats,
  currentChatId: null,
  isNewChat: true,
  searchQuery: '',
  attachedFiles: [],
};

function chatReducer(state, action) {
  switch (action.type) {
    case 'CREATE_NEW_CHAT':
      return {
        ...state,
        currentChatId: null,
        isNewChat: true,
        attachedFiles: []
      };

    case 'SEND_MESSAGE': {
      const { content, attachments = [] } = action.payload;
      const userMessage = {
        id: Date.now().toString(),
        content,
        sender: 'user',
        timestamp: new Date(),
        attachments: attachments.length > 0 ? attachments : undefined
      };

      if (state.isNewChat) {
        // Create new chat
        const newChat = {
          id: Date.now().toString(),
          title: content.length > 50 ? content.substring(0, 50) + '...' : content,
          messages: [userMessage],
          createdAt: new Date()
        };

        // Add assistant response after a short delay
        setTimeout(() => {
          const assistantMessage = {
            id: (Date.now() + 1).toString(),
            content: "I'm a placeholder assistant response. This is where the AI would respond to your message!",
            sender: 'assistant',
            timestamp: new Date()
          };
          
          // This would need to be handled differently in a real app
          // For now, we'll just add it immediately
          newChat.messages.push(assistantMessage);
        }, 1000);

        return {
          ...state,
          chats: [newChat, ...state.chats],
          currentChatId: newChat.id,
          isNewChat: false,
          attachedFiles: []
        };
      } else if (state.currentChatId) {
        // Add to existing chat
        const updatedChats = state.chats.map(chat => 
          chat.id === state.currentChatId
            ? { ...chat, messages: [...chat.messages, userMessage] }
            : chat
        );

        // Add assistant response after a short delay
        setTimeout(() => {
          const assistantMessage = {
            id: (Date.now() + 1).toString(),
            content: "I'm a placeholder assistant response. This is where the AI would respond to your message!",
            sender: 'assistant',
            timestamp: new Date()
          };
          
          // This would need to be handled differently in a real app
          // For now, we'll just add it immediately
          const chatToUpdate = updatedChats.find(chat => chat.id === state.currentChatId);
          if (chatToUpdate) {
            chatToUpdate.messages.push(assistantMessage);
          }
        }, 1000);

        return {
          ...state,
          chats: updatedChats,
          attachedFiles: []
        };
      }
      return state;
    }

    case 'SET_CURRENT_CHAT':
      return {
        ...state,
        currentChatId: action.payload,
        isNewChat: false,
        attachedFiles: []
      };

    case 'SET_SEARCH_QUERY':
      return {
        ...state,
        searchQuery: action.payload
      };

    case 'ADD_ATTACHMENT':
      return {
        ...state,
        attachedFiles: [...state.attachedFiles, action.payload]
      };

    case 'REMOVE_ATTACHMENT':
      return {
        ...state,
        attachedFiles: state.attachedFiles.filter((_, index) => index !== action.payload)
      };

    case 'CLEAR_ATTACHMENTS':
      return {
        ...state,
        attachedFiles: []
      };

    case 'DELETE_CHAT':
      return {
        ...state,
        chats: state.chats.filter(chat => chat.id !== action.payload),
        currentChatId: state.currentChatId === action.payload ? null : state.currentChatId,
        isNewChat: state.currentChatId === action.payload
      };

    default:
      return state;
  }
}

const ChatContext = createContext(undefined);

export const useChat = () => {
  const context = useContext(ChatContext);
  if (context === undefined) {
    throw new Error('useChat must be used within a ChatProvider');
  }
  return context;
};

export const ChatProvider = ({ children }) => {
  const [state, dispatch] = useReducer(chatReducer, initialState);

  const createNewChat = () => {
    dispatch({ type: 'CREATE_NEW_CHAT' });
  };

  const sendMessage = (content, attachments) => {
    dispatch({ type: 'SEND_MESSAGE', payload: { content, attachments } });
  };

  const setCurrentChat = (chatId) => {
    dispatch({ type: 'SET_CURRENT_CHAT', payload: chatId });
  };

  const setSearchQuery = (query) => {
    dispatch({ type: 'SET_SEARCH_QUERY', payload: query });
  };

  const addAttachment = (file) => {
    dispatch({ type: 'ADD_ATTACHMENT', payload: file });
  };

  const removeAttachment = (fileIndex) => {
    dispatch({ type: 'REMOVE_ATTACHMENT', payload: fileIndex });
  };

  const clearAttachments = () => {
    dispatch({ type: 'CLEAR_ATTACHMENTS' });
  };

  const deleteChat = (chatId) => {
    dispatch({ type: 'DELETE_CHAT', payload: chatId });
  };

  const value = {
    state,
    createNewChat,
    sendMessage,
    setCurrentChat,
    setSearchQuery,
    addAttachment,
    removeAttachment,
    clearAttachments,
    deleteChat,
  };

  return (
    <ChatContext.Provider value={value}>
      {children}
    </ChatContext.Provider>
  );
};
