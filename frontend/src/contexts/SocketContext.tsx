import React, { createContext, useContext, useEffect, useMemo, useRef, useState } from 'react';
import { io, Socket } from 'socket.io-client';

export type SocketContextValue = {
  socket: Socket | null;
  connected: boolean;
  joinRace: (raceId: string) => void;
};

const SocketContext = createContext<SocketContextValue>({ socket: null, connected: false, joinRace: () => {} });

export const SocketProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [connected, setConnected] = useState(false);
  const socketRef = useRef<Socket | null>(null);

  useEffect(() => {
    const url = import.meta.env.VITE_WS_URL || import.meta.env.VITE_API_URL?.replace('/api', '') || 'http://localhost:5000';
    const socket = io(url, {
      autoConnect: true,
      reconnection: true,
      transports: ['websocket'],
    });
    socketRef.current = socket;

    socket.on('connect', () => setConnected(true));
    socket.on('disconnect', () => setConnected(false));

    socket.on('race-start', (raceData) => {
      // TODO: integrate with race state once available
      console.debug('race-start', raceData);
    });

    socket.on('player-progress', (progress) => {
      // TODO: integrate progress into UI state
      console.debug('player-progress', progress);
    });

    return () => {
      socket.disconnect();
    };
  }, []);

  const joinRace = (raceId: string) => {
    socketRef.current?.emit('join-race', raceId);
  };

  const value = useMemo(
    () => ({ socket: socketRef.current, connected, joinRace }),
    [connected]
  );

  return <SocketContext.Provider value={value}>{children}</SocketContext.Provider>;
};

export const useSocket = () => useContext(SocketContext);
