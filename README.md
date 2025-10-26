# Inteliq Chat Application

A modern, responsive chat application built with React, TypeScript, and Material-UI, designed to replicate the functionality and design of ChatGPT-like interfaces.

## Features

### 🎨 UI/UX Features
- **Modern Design**: Clean, professional interface matching the provided Figma designs
- **Responsive Layout**: Works seamlessly across desktop and tablet screen sizes
- **Dark/Light Theme**: Consistent color scheme with proper contrast
- **Smooth Animations**: Hover effects and transitions for better user experience

### 💬 Chat Functionality
- **New Chat Screen**: Welcome interface with suggestion cards for quick start
- **Active Chat Screen**: Real-time conversation interface with message history
- **Message Sending**: Send text messages with Enter key or click
- **Auto-responses**: Simulated AI responses with realistic delays
- **Chat History**: Persistent chat sessions with searchable history

### 📎 File Attachments
- **Drag & Drop**: Drag files directly into the input area
- **Paste Support**: Paste files from clipboard (Ctrl+V)
- **Multiple Files**: Support for attaching multiple files simultaneously
- **File Management**: Individual file removal and bulk clear functionality
- **Progress Indicators**: Visual feedback for file uploads

### 🔍 Search & Navigation
- **Real-time Search**: Filter recent chats as you type
- **Navigation Menu**: Home, Library, History, and Explore sections
- **Chat Management**: Create new chats and delete existing ones
- **Keyboard Shortcuts**: Quick access to different sections

## Technology Stack

- **Frontend Framework**: React 19.2.0
- **Language**: TypeScript 4.9.5
- **UI Library**: Material-UI (MUI) 7.3.4
- **State Management**: Zustand
- **Styling**: Emotion (CSS-in-JS)
- **Build Tool**: Create React App

## Project Structure

```
src/
├── components/
│   ├── Sidebar.tsx          # Left navigation sidebar
│   ├── ChatInterface.tsx    # Main chat interface component
│   ├── MessageInput.tsx     # Message input with file attachments
│   └── SuggestionCards.tsx  # Quick suggestion cards
├── store/
│   └── chatStore.ts         # Zustand state management
├── App.tsx                  # Main application component
├── App.css                  # Global styles
├── index.tsx               # Application entry point
└── index.css               # Base styles
```

## Installation & Setup

### Prerequisites
- Node.js (version 16 or higher)
- npm or yarn package manager

### Installation Steps

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd frontend-intern-task
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm start
   ```

4. **Open your browser**
   Navigate to `http://localhost:3000` to view the application

### Build for Production

```bash
npm run build
```

This creates an optimized production build in the `build` folder.

## Usage Guide

### Starting a New Chat
1. Click the "+ New Chat" button in the header
2. Use the suggestion cards to quickly start a conversation
3. Type your message in the input field and press Enter or click Send

### Managing Files
1. **Drag & Drop**: Drag files from your computer into the input area
2. **Paste**: Copy files and paste them using Ctrl+V (or Cmd+V on Mac)
3. **Attach Button**: Click the paperclip icon to open the attachment panel
4. **Remove Files**: Click the minus (-) icon next to individual files or the trash icon to clear all

### Searching Chats
1. Use the search bar in the sidebar to filter recent chats
2. Type any part of the chat title to find specific conversations
3. Clear the search to show all chats again

### Navigation
- **Home**: Current page (main chat interface)
- **Library**: Access saved conversations (placeholder)
- **History**: View chat history (placeholder)
- **Explore**: Discover new features (placeholder)

## Key Features Implementation

### State Management
The application uses Zustand for efficient state management with the following key features:
- Chat creation and management
- Message handling with timestamps
- File attachment state
- Search functionality
- UI state management

### File Handling
Comprehensive file attachment system supporting:
- Multiple file types
- Drag and drop interface
- Clipboard paste functionality
- File size display
- Individual and bulk file removal

### Responsive Design
- Mobile-first approach with Material-UI breakpoints
- Collapsible sidebar for smaller screens
- Flexible layout that adapts to different screen sizes
- Touch-friendly interface elements

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Development Notes

### Code Quality
- TypeScript for type safety
- Functional components with React hooks
- Clean, readable code structure
- Consistent naming conventions
- Proper error handling

### Performance Optimizations
- Efficient re-rendering with proper state management
- Lazy loading for better performance
- Optimized bundle size
- Smooth animations and transitions

## Future Enhancements

Potential improvements that could be added:
- Real-time messaging with WebSocket integration
- File preview functionality
- Message search within conversations
- Export chat functionality
- User authentication
- Theme customization
- Voice message support

## Troubleshooting

### Common Issues

1. **Dependencies not installing**
   - Clear npm cache: `npm cache clean --force`
   - Delete node_modules and package-lock.json, then run `npm install`

2. **Build errors**
   - Ensure all TypeScript types are properly defined
   - Check for any missing imports

3. **File upload not working**
   - Ensure files are being dropped in the correct area
   - Check browser console for any JavaScript errors

## Contributing

This is a take-home assignment project. For any questions or issues, please refer to the assignment documentation.

## License

This project is created for educational and assessment purposes as part of a frontend intern take-home assignment.