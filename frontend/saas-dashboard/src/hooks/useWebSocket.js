// src/hooks/useWebSocket.js

import { useEffect, useRef, useState } from 'react';

export const useWebSocket = (url) => {
  const [lastMessage, setLastMessage] = useState(null);
  const [readyState, setReadyState] = useState('connecting');
  const socketRef = useRef(null);

  useEffect(() => {
    // Create WebSocket connection
    socketRef.current = new WebSocket(url);
    
    // Connection opened
    socketRef.current.onopen = () => {
      setReadyState('open');
      console.log('WebSocket connection established');
    };
    
    // Connection closed
    socketRef.current.onclose = () => {
      setReadyState('closed');
      console.log('WebSocket connection closed');
    };
    
    // Connection error
    socketRef.current.onerror = (error) => {
      console.error('WebSocket error:', error);
    };
    
    // Listen for messages
    socketRef.current.onmessage = (event) => {
      const data = JSON.parse(event.data);
      setLastMessage(data);
    };
    
    // Clean up on unmount
    return () => {
      if (socketRef.current) {
        socketRef.current.close();
      }
    };
  }, [url]);

  // Function to send a message
  const sendMessage = (message) => {
    if (socketRef.current && readyState === 'open') {
      socketRef.current.send(JSON.stringify(message));
    }
  };

  return { lastMessage, readyState, sendMessage };
};