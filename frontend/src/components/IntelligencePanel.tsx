import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import designTokens from '../utils/designTokens';

interface IntelligencePanelProps {
  wpm?: number;
  accuracy?: number;
  errors?: number;
  isTyping?: boolean;
  weakKeys?: string[];
}

const IntelligencePanel: React.FC<IntelligencePanelProps> = ({
  wpm = 0,
  accuracy = 0,
  errors = 0,
  isTyping = false,
  weakKeys = [],
}) => {
  const [sparklineData, setSparklineData] = useState<number[]>([45, 48, 52, 50, 55, 58, 60, 62, 65, 68]);

  return (
    <motion.aside
      className="fixed right-0 top-[52px] w-[320px] h-[calc(100vh-52px-28px)] border-l overflow-y-auto"
      style={{
        backgroundColor: designTokens.colors.background,
        borderColor: designTokens.colors.border,
      }}
      initial={{ x: 320 }}
      animate={{ x: 0 }}
      transition={{ duration: 0.3 }}
    >
      <div className="p-4 space-y-4">
        {/* LIVE WPM - Big Number */}
        <motion.div
          className="text-center"
          animate={{ opacity: isTyping ? 0.7 : 1 }}
          transition={{ duration: 0.3 }}
        >
          <motion.div
            className="text-5xl font-bold"
            style={{
              color: designTokens.colors.primary,
              background: `linear-gradient(135deg, ${designTokens.colors.primary}, ${designTokens.colors.secondary})`,
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
            }}
            animate={{ scale: wpm > 0 ? 1 : 0.95 }}
          >
            {wpm}
          </motion.div>
          <p style={{ color: designTokens.colors.textSecondary }} className="text-sm mt-1">
            WPM
          </p>
        </motion.div>

        {/* ACCURACY */}
        <motion.div
          className="p-3 rounded border"
          style={{
            backgroundColor: designTokens.colors.surface,
            borderColor: designTokens.colors.border,
            opacity: isTyping ? 0.6 : 1,
          }}
        >
          <div className="flex items-center justify-between mb-2">
            <span style={{ color: designTokens.colors.textSecondary }} className="text-xs font-medium">
              ACCURACY
            </span>
            <motion.span
              style={{ color: accuracy >= 95 ? designTokens.colors.success : designTokens.colors.warning }}
              className="text-lg font-bold"
              key={accuracy}
              animate={{ scale: [1, 1.1, 1] }}
              transition={{ duration: 0.3 }}
            >
              {accuracy}%
            </motion.span>
          </div>
          <div
            className="w-full h-2 rounded-full overflow-hidden"
            style={{ backgroundColor: designTokens.colors.border }}
          >
            <motion.div
              className="h-full"
              style={{
                background: `linear-gradient(90deg, ${designTokens.colors.success}, ${designTokens.colors.primary})`,
              }}
              animate={{ width: `${accuracy}%` }}
              transition={{ duration: 0.5 }}
            />
          </div>
        </motion.div>

        {/* ERRORS */}
        <motion.div
          className="p-3 rounded border"
          style={{
            backgroundColor: designTokens.colors.surface,
            borderColor: designTokens.colors.border,
          }}
        >
          <div className="flex items-center justify-between">
            <span style={{ color: designTokens.colors.textSecondary }} className="text-xs font-medium">
              ERRORS
            </span>
            <motion.span
              style={{ color: errors > 5 ? designTokens.colors.error : designTokens.colors.success }}
              className="text-lg font-bold"
              key={errors}
              animate={errors > 0 ? { x: [-2, 2, -2, 0] } : {}}
              transition={{ duration: 0.3 }}
            >
              {errors}
            </motion.span>
          </div>
        </motion.div>

        {/* DIVIDER */}
        <motion.div style={{ backgroundColor: designTokens.colors.border }} className="h-px" />

        {/* SPARKLINE CHART */}
        <motion.div>
          <p style={{ color: designTokens.colors.textSecondary }} className="text-xs font-medium mb-3">
            WPM TREND
          </p>
          <svg viewBox="0 0 280 60" className="w-full h-12">
            <defs>
              <linearGradient id="sparklineGrad" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor={designTokens.colors.primary} stopOpacity="0.3" />
                <stop offset="100%" stopColor={designTokens.colors.primary} stopOpacity="0.01" />
              </linearGradient>
            </defs>

            {/* Area under line */}
            <polygon
              points={`0,50 ${sparklineData
                .map((val, idx) => `${(idx / (sparklineData.length - 1)) * 280},${50 - (val / 100) * 40}`)
                .join(' ')} 280,50`}
              fill="url(#sparklineGrad)"
            />

            {/* Line */}
            <polyline
              points={sparklineData
                .map((val, idx) => `${(idx / (sparklineData.length - 1)) * 280},${50 - (val / 100) * 40}`)
                .join(' ')}
              fill="none"
              stroke={designTokens.colors.primary}
              strokeWidth="2"
              vectorEffect="non-scaling-stroke"
            />

            {/* Last point dot */}
            <circle
              cx="280"
              cy={50 - (sparklineData[sparklineData.length - 1] / 100) * 40}
              r="2.5"
              fill={designTokens.colors.primary}
            />
          </svg>
        </motion.div>

        {/* WEAK KEYS */}
        {weakKeys.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <p style={{ color: designTokens.colors.textSecondary }} className="text-xs font-medium mb-2">
              WEAK KEYS
            </p>
            <div className="flex flex-wrap gap-2">
              {weakKeys.slice(0, 3).map((key, idx) => (
                <motion.div
                  key={idx}
                  className="px-2 py-1 rounded text-xs font-mono"
                  style={{
                    backgroundColor: designTokens.colors.surface,
                    color: designTokens.colors.warning,
                    border: `1px solid ${designTokens.colors.border}`,
                  }}
                  whileHover={{ scale: 1.05 }}
                >
                  {key}
                </motion.div>
              ))}
            </div>
          </motion.div>
        )}

        {/* TIP */}
        <motion.div
          className="p-3 rounded border"
          style={{
            backgroundColor: `${designTokens.colors.primary}10`,
            borderColor: designTokens.colors.primary,
          }}
        >
          <p style={{ color: designTokens.colors.textSecondary }} className="text-xs font-medium mb-1">
            💡 TIP
          </p>
          <p style={{ color: designTokens.colors.textSecondary }} className="text-xs leading-relaxed">
            {isTyping ? 'Stay focused. Accuracy first, speed follows.' : 'Practice weak keys to improve accuracy.'}
          </p>
        </motion.div>
      </div>
    </motion.aside>
  );
};

export default IntelligencePanel;
