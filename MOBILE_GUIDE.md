# 📱 TypoMaster Mobile Experience

Complete mobile optimization guide for TypoMaster typing application.

## Features

### 🎯 Touch-Optimized Interface

#### Virtual Keyboard
- Full QWERTY layout with touch-optimized buttons
- Haptic feedback on key press (if supported)
- Dedicated Backspace, Space, and Enter keys
- Auto-hides on desktop, shows only on mobile
- Accessible with proper ARIA labels

#### Gesture Controls
- **Swipe Left/Right**: Switch between typing modes (time/words/quote/custom)
- **Tap**: Focus typing input area
- **Long Press**: Reset current test (500ms delay)
- **Pinch Zoom**: Adjust font size (12-24px range)

#### Bottom Navigation
- Quick access to Dashboard, Test, Practice, Leaderboard
- "More" button opens slide-up menu for additional pages
- Active route highlighting with accent color
- Emoji icons for visual clarity

### 📐 Responsive Design

#### Breakpoints
- Mobile: < 768px
- Tablet: 768px - 1024px  
- Desktop: > 1024px

#### Mobile-Specific Adjustments
- Reduced padding on cards (p-4 instead of p-8)
- Stack layouts vertically on small screens
- Full-width buttons on mobile
- Bottom padding to avoid keyboard overlap (pb-32 on typing test)
- Gesture help tooltip shows only on mobile

### 🎨 UI Components

#### MobileKeyboard
```tsx
<MobileKeyboard 
  onKeyPress={(key) => handleKey(key)} 
  disabled={!testActive}
/>
```

#### MobileNav
Bottom navigation bar with slide-up menu overlay for additional options.

#### useGestures Hook
```tsx
const gestureHandlers = useGestures({
  onSwipeLeft: () => nextMode(),
  onSwipeRight: () => prevMode(),
  onTap: () => focusInput(),
  onLongPress: () => resetTest(),
  onPinch: (scale) => adjustFontSize(scale),
});

<div {...gestureHandlers}>
  {/* Content */}
</div>
```

#### useIsMobile Hook
```tsx
const isMobile = useIsMobile(); // true if screen width < 768px

{isMobile && <MobileKeyboard />}
```

### 🔧 Mobile Performance

- Lazy-loaded routes with React.lazy and Suspense
- Code splitting (vendor/ui/charts chunks)
- Minified bundle with Terser
- Reduced motion support via Framer Motion
- Touch event listeners with passive flag for better scrolling

### ♿ Accessibility

- Semantic HTML elements
- ARIA labels on all interactive elements
- Focus indicators (focus-visible ring)
- Screen reader support
- Reduced motion preference respected
- High contrast mode compatible

## Implementation Details

### File Structure
```
frontend/src/
├── components/
│   ├── MobileKeyboard.tsx    # Virtual keyboard component
│   ├── MobileNav.tsx          # Bottom nav + slide-up menu
│   └── ...
├── hooks/
│   ├── useGestures.ts         # Touch gesture detection
│   └── useMobile.ts           # Mobile breakpoint detection
├── pages/
│   ├── TypingTestPage.tsx     # Main test with gestures
│   ├── DashboardPage.tsx      # Mobile-responsive dashboard
│   └── ...
└── App.tsx                    # Includes MobileNav
```

### Key Technologies

- **React 18**: Core framework
- **TypeScript**: Type safety
- **Tailwind CSS**: Responsive utilities (md: breakpoint)
- **Framer Motion**: Smooth animations with reduced-motion support
- **Vite**: Fast dev server with HMR

### Browser Support

- Chrome/Edge 90+
- Safari 14+ (iOS 14+)
- Firefox 88+
- Samsung Internet 14+

Touch events supported on all modern mobile browsers.

### Testing

#### Mobile Responsiveness
```bash
# Test on various screen sizes
- iPhone SE (375px)
- iPhone 12/13 (390px)
- Pixel 5 (393px)
- iPad Mini (768px)
- iPad Pro (1024px)
```

#### Gesture Testing
1. Swipe left/right on typing area → Mode changes
2. Tap typing area → Input focuses
3. Long press (500ms) → Test resets
4. Pinch zoom → Font size adjusts

#### Lighthouse Mobile Audit
Target scores:
- Performance: 90+
- Accessibility: 100
- Best Practices: 95+
- SEO: 100

## Usage Examples

### Add Gestures to New Component
```tsx
import { useGestures } from '../hooks/useGestures';

const MyComponent = () => {
  const gestureHandlers = useGestures({
    onSwipeLeft: () => console.log('Swiped left'),
    onSwipeRight: () => console.log('Swiped right'),
    onTap: () => console.log('Tapped'),
  });

  return <div {...gestureHandlers}>Swipe me!</div>;
};
```

### Conditional Mobile Rendering
```tsx
import { useIsMobile } from '../hooks/useMobile';

const MyComponent = () => {
  const isMobile = useIsMobile();

  return (
    <div>
      {isMobile ? (
        <MobileView />
      ) : (
        <DesktopView />
      )}
    </div>
  );
};
```

### Virtual Keyboard Integration
```tsx
import MobileKeyboard from '../components/MobileKeyboard';
import { useIsMobile } from '../hooks/useMobile';

const TextInput = () => {
  const [text, setText] = useState('');
  const isMobile = useIsMobile();

  const handleKeyPress = (key: string) => {
    if (key === 'Backspace') {
      setText(text.slice(0, -1));
    } else {
      setText(text + key);
    }
  };

  return (
    <>
      <textarea value={text} onChange={(e) => setText(e.target.value)} />
      {isMobile && <MobileKeyboard onKeyPress={handleKeyPress} />}
    </>
  );
};
```

## Best Practices

### Touch Targets
- Minimum 44x44px tap area (iOS HIG)
- 48x48dp for Android (Material Design)
- Adequate spacing between interactive elements

### Viewport
```html
<meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no" />
```

### Performance
- Use `passive: true` for touch event listeners
- Throttle/debounce gesture callbacks if expensive
- Lazy load images with `loading="lazy"`
- Use CSS transforms for animations (GPU-accelerated)

### Accessibility
- Test with screen readers (VoiceOver, TalkBack)
- Ensure keyboard navigation works
- Provide text alternatives for gestures
- Respect reduced-motion preferences

## Troubleshooting

### Virtual Keyboard Not Showing
- Check `useIsMobile()` returns true
- Verify screen width < 768px
- Clear browser cache

### Gestures Not Working
- Ensure element has touch event handlers spread: `{...gestureHandlers}`
- Check touch events aren't prevented by parent
- Test on real device (not just Chrome DevTools)

### Layout Shifts on Mobile
- Add bottom padding to account for mobile keyboard
- Use `pb-32 md:pb-6` pattern for pages with MobileKeyboard
- Test with keyboard open

### Font Size Not Changing with Pinch
- Verify `fontSize` state is applied to element style
- Check min/max bounds (12-24px default)
- Ensure pinch handler is correctly bound

## Future Enhancements

- [ ] PWA support for offline typing
- [ ] Install prompt on mobile browsers
- [ ] Native app wrappers (React Native/Capacitor)
- [ ] Voice input for dictation mode
- [ ] Swipe gestures on leaderboard/profile pages
- [ ] Shake to reset test
- [ ] Multi-finger gestures (3-finger swipe for menu)
- [ ] Custom keyboard layouts (DVORAK mobile)
- [ ] Haptic feedback intensity settings
- [ ] Mobile-specific tutorials/onboarding

---

**Made by yash vijay** | [GitHub](https://github.com) | [Demo](http://localhost:5174)
