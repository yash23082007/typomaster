import React from 'react';

interface MobileKeyboardProps {
  onKeyPress: (key: string) => void;
  disabled?: boolean;
}

const keyboardLayout = [
  ['q', 'w', 'e', 'r', 't', 'y', 'u', 'i', 'o', 'p'],
  ['a', 's', 'd', 'f', 'g', 'h', 'j', 'k', 'l'],
  ['z', 'x', 'c', 'v', 'b', 'n', 'm'],
];

const MobileKeyboard: React.FC<MobileKeyboardProps> = ({ onKeyPress, disabled = false }) => {
  const handleKeyPress = (key: string) => {
    if (!disabled) {
      onKeyPress(key);
      // Haptic feedback if available
      if (navigator.vibrate) {
        navigator.vibrate(10);
      }
    }
  };

  return (
    <div className="mobile-keyboard w-full rounded-t-3xl border-t border-white/10 bg-ink/95 p-4 backdrop-blur-lg md:hidden">
      <div className="mx-auto max-w-2xl space-y-2">
        {keyboardLayout.map((row, rowIndex) => (
          <div
            key={rowIndex}
            className="flex justify-center gap-1"
            style={{ paddingLeft: rowIndex === 1 ? '1.5rem' : rowIndex === 2 ? '3rem' : '0' }}
          >
            {row.map((key) => (
              <button
                key={key}
                onClick={() => handleKeyPress(key)}
                disabled={disabled}
                className="flex h-11 w-9 items-center justify-center rounded-lg border border-white/10 bg-white/5 text-sm font-semibold text-textLight transition-all active:scale-95 active:bg-white/10 disabled:opacity-40"
              >
                {key}
              </button>
            ))}
          </div>
        ))}
        <div className="flex justify-center gap-2">
          <button
            onClick={() => handleKeyPress('Backspace')}
            disabled={disabled}
            className="flex h-11 w-20 items-center justify-center rounded-lg border border-white/10 bg-white/5 text-xs font-semibold text-textLight transition-all active:scale-95 active:bg-white/10 disabled:opacity-40"
          >
            ⌫ Back
          </button>
          <button
            onClick={() => handleKeyPress(' ')}
            disabled={disabled}
            className="flex h-11 flex-1 items-center justify-center rounded-lg border border-white/10 bg-white/5 text-xs font-semibold text-textLight transition-all active:scale-95 active:bg-white/10 disabled:opacity-40"
          >
            Space
          </button>
          <button
            onClick={() => handleKeyPress('Enter')}
            disabled={disabled}
            className="flex h-11 w-20 items-center justify-center rounded-lg border border-white/10 bg-white/5 text-xs font-semibold text-textLight transition-all active:scale-95 active:bg-white/10 disabled:opacity-40"
          >
            ↵ Enter
          </button>
        </div>
      </div>
    </div>
  );
};

export default MobileKeyboard;
