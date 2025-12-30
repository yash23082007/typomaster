import { TestResult } from '../services/typingService';

export const shareResults = async (results: TestResult): Promise<boolean> => {
  const text = `I just typed at ${results.wpm} WPM with ${results.accuracy.toFixed(1)}% accuracy on TypoMaster! 🚀`;
  const url = results.testId 
    ? `https://typomaster.com/share/${results.testId}` 
    : 'https://typomaster.com';

  // Try Web Share API first (mobile/modern browsers)
  if (navigator.share) {
    try {
      await navigator.share({
        title: 'My TypoMaster Results',
        text: text,
        url: url,
      });
      return true;
    } catch (err) {
      // User cancelled or share failed
      return false;
    }
  }

  // Fallback: Copy to clipboard
  try {
    await navigator.clipboard.writeText(`${text}\n${url}`);
    return true;
  } catch (err) {
    console.error('Share failed:', err);
    return false;
  }
};

export const generateSocialShareLinks = (results: TestResult) => {
  const text = encodeURIComponent(`I just typed at ${results.wpm} WPM with ${results.accuracy.toFixed(1)}% accuracy on TypoMaster!`);
  const url = encodeURIComponent('https://typomaster.com');

  return {
    twitter: `https://twitter.com/intent/tweet?text=${text}&url=${url}`,
    facebook: `https://www.facebook.com/sharer/sharer.php?u=${url}&quote=${text}`,
    linkedin: `https://www.linkedin.com/sharing/share-offsite/?url=${url}`,
    reddit: `https://reddit.com/submit?url=${url}&title=${text}`,
  };
};
