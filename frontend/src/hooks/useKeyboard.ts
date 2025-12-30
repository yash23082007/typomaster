import { useEffect } from 'react';

export function useKeyboard(keys: string[], handler: (key: string) => void) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (keys.includes(e.key)) handler(e.key);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [keys, handler]);
}

interface ShortcutConfig {
  key: string;
  ctrl?: boolean;
  shift?: boolean;
  alt?: boolean;
  action: () => void;
  description?: string;
}

export function useKeyboardShortcuts(shortcuts: ShortcutConfig[]) {
  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      shortcuts.forEach(shortcut => {
        const ctrlMatch = (shortcut.ctrl || false) === e.ctrlKey;
        const shiftMatch = (shortcut.shift || false) === e.shiftKey;
        const altMatch = (shortcut.alt || false) === e.altKey;
        
        if (e.key === shortcut.key && ctrlMatch && shiftMatch && altMatch) {
          e.preventDefault();
          shortcut.action();
        }
      });
    };
    
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, [shortcuts]);
}
