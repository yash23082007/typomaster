import React, { createContext, useContext, useState } from 'react';

export type TypingState = {
  text: string;
  input: string;
};

type TypingContextValue = {
  state: TypingState;
  setState: React.Dispatch<React.SetStateAction<TypingState>>;
};

const TypingContext = createContext<TypingContextValue | undefined>(undefined);

export const TypingProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [state, setState] = useState<TypingState>({ text: '', input: '' });
  return <TypingContext.Provider value={{ state, setState }}>{children}</TypingContext.Provider>;
};

export const useTyping = () => {
  const ctx = useContext(TypingContext);
  if (!ctx) throw new Error('useTyping must be used within TypingProvider');
  return ctx;
};
