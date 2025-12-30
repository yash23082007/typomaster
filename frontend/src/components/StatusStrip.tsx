import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Wifi, Zap, Target } from 'lucide-react';
import designTokens from '../utils/designTokens';

interface StatusStripProps {
  wpm?: number;
  accuracy?: number;
  latency?: number;
  connected?: boolean;
}

const StatusStrip: React.FC<StatusStripProps> = ({ wpm = 0, accuracy = 0, latency = 45, connected = true }) => {
  const [fps, setFps] = useState(60);

  useEffect(() => {
    let frameCount = 0;
    let lastTime = performance.now();

    const countFrames = () => {
      frameCount++;
      const currentTime = performance.now();

      if (currentTime >= lastTime + 1000) {
        setFps(frameCount);
        frameCount = 0;
        lastTime = currentTime;
      }

      requestAnimationFrame(countFrames);
    };

    const raf = requestAnimationFrame(countFrames);
    return () => cancelAnimationFrame(raf);
  }, []);

  return (
    <motion.footer
      className="fixed bottom-0 left-0 right-0 h-[28px] border-t flex items-center justify-between px-4 gap-4 text-xs"
      style={{
        backgroundColor: designTokens.colors.background,
        borderColor: designTokens.colors.border,
      }}
      initial={{ y: 28 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.3 }}
    >
      {/* LEFT: Live Stats */}
      <div className="flex items-center gap-6">
        <motion.div className="flex items-center gap-1">
          <Zap size={12} style={{ color: designTokens.colors.primary }} />
          <span style={{ color: designTokens.colors.textSecondary }}>WPM</span>
          <motion.span
            style={{ color: designTokens.colors.textPrimary }}
            key={wpm}
            animate={{ scale: [1, 1.1, 1] }}
            transition={{ duration: 0.2 }}
            className="font-semibold"
          >
            {wpm}
          </motion.span>
        </motion.div>

        <motion.div className="flex items-center gap-1">
          <Target size={12} style={{ color: designTokens.colors.success }} />
          <span style={{ color: designTokens.colors.textSecondary }}>ACC</span>
          <motion.span
            style={{ color: designTokens.colors.textPrimary }}
            key={accuracy}
            animate={{ scale: [1, 1.1, 1] }}
            transition={{ duration: 0.2 }}
            className="font-semibold"
          >
            {accuracy}%
          </motion.span>
        </motion.div>
      </div>

      {/* CENTER: Divider */}
      <div
        className="h-4 w-px"
        style={{ backgroundColor: designTokens.colors.border }}
      />

      {/* RIGHT: Server Status & Performance */}
      <div className="flex items-center gap-6">
        {/* Server Status */}
        <motion.div className="flex items-center gap-1">
          <motion.div
            animate={{ scale: connected ? [1, 1.1, 1] : 0.8 }}
            transition={{ repeat: Infinity, duration: 2 }}
          >
            <Wifi
              size={12}
              style={{ color: connected ? designTokens.colors.success : designTokens.colors.error }}
            />
          </motion.div>
          <span style={{ color: designTokens.colors.textSecondary }}>
            {connected ? 'Connected' : 'Offline'}
          </span>
          <span style={{ color: designTokens.colors.textTertiary }} className="text-[10px]">
            {latency}ms
          </span>
        </motion.div>

        {/* FPS */}
        <motion.div className="flex items-center gap-1">
          <span style={{ color: designTokens.colors.textSecondary }}>FPS</span>
          <span
            style={{
              color: fps >= 55 ? designTokens.colors.success : fps >= 30 ? designTokens.colors.warning : designTokens.colors.error,
            }}
            className="font-semibold text-[10px]"
          >
            {fps}
          </span>
        </motion.div>

        {/* Help Hint */}
        <motion.span
          style={{ color: designTokens.colors.textTertiary }}
          className="text-[10px] hidden md:inline opacity-50"
        >
          Press Ctrl+K for commands
        </motion.span>
      </div>
    </motion.footer>
  );
};

export default StatusStrip;
