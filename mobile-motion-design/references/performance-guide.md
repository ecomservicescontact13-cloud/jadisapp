# Mobile Animation Performance Guide

## Critical Rules

### DO (GPU-Accelerated Properties)

Animate ONLY these properties for 60fps on mobile:

- `transform: translateX/Y/Z()` - Position changes
- `transform: scale()` - Size changes
- `transform: rotate()` - Rotation
- `opacity` - Fade in/out

### DO NOT (Layout-Triggering Properties)

Never animate these properties (cause layout recalculation):

- `width`, `height` - Use scale transforms instead
- `top`, `left`, `right`, `bottom` - Use translate instead
- `margin`, `padding` - Adjust parent with transforms
- `font-size` - Use scale on the element
- `border-width` - Use box-shadow or pseudo-elements
- `display` - Use opacity + pointer-events or AnimatePresence

## CSS vs Framer Motion Decision Tree

```
Simple hover/active states? → CSS transitions (lighter)
  ↓
Complex sequences with logic? → Framer Motion
  ↓
Gesture-driven (drag/swipe)? → Framer Motion
  ↓
List reordering/animations? → Framer Motion + layout
  ↓
Simple fade/slide on mount? → CSS @keyframes or Framer Motion
```

## CSS Animation Quick Reference

### For simple states (preferred for performance):

```css
/* Button press feedback */
.btn-press {
  transition: transform 0.15s cubic-bezier(0.4, 0, 0.2, 1);
}
.btn-press:active {
  transform: scale(0.96);
}

/* Fade in on mount */
@keyframes fadeInUp {
  from { opacity: 0; transform: translateY(16px); }
  to { opacity: 1; transform: translateY(0); }
}
.fade-in-up {
  animation: fadeInUp 0.4s ease-out forwards;
}

/* Stagger children with CSS only */
.stagger-children > *:nth-child(1) { animation-delay: 0ms; }
.stagger-children > *:nth-child(2) { animation-delay: 50ms; }
.stagger-children > *:nth-child(3) { animation-delay: 100ms; }
.stagger-children > *:nth-child(4) { animation-delay: 150ms; }
.stagger-children > *:nth-child(5) { animation-delay: 200ms; }
```

## React/Framer Motion Performance

### Use `layout` prop carefully:

```tsx
// Good: layout animations for list reordering
<motion.div layout layoutId="card" transition={{ type: 'spring', stiffness: 500, damping: 30 }}>
  {content}
</motion.div>

// Avoid: layout on too many elements simultaneously
// Limit to 5-10 elements max
```

### Lazy load animation components:

```tsx
import { lazy, Suspense } from 'react';

const HeavyAnimation = lazy(() => import('./HeavyAnimation'));

// Only load when needed
<Suspense fallback={<div className="h-20 bg-muted animate-pulse" />}>
  <HeavyAnimation />
</Suspense>
```

### Use `useReducedMotion` hook:

```tsx
import { useReducedMotion } from 'framer-motion';

export const AccessibleAnimation = ({ children }: { children: React.ReactNode }) => {
  const shouldReduceMotion = useReducedMotion();
  
  if (shouldReduceMotion) {
    return <>{children}</>; // No animation
  }
  
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
    >
      {children}
    </motion.div>
  );
};
```

## Memory Management

```tsx
// Cleanup animation on unmount
useEffect(() => {
  const controls = animate(x, 100, { duration: 1 });
  return () => controls.stop(); // Important!
}, []);

// Limit concurrent animations
const MAX_CONCURRENT = 5;
const [activeAnimations, setActiveAnimations] = useState(0);

const startAnimation = useCallback(() => {
  if (activeAnimations >= MAX_CONCURRENT) return;
  setActiveAnimations(prev => prev + 1);
  // ... animate
}, [activeAnimations]);
```

## Browser-Specific Optimizations

### iOS Safari:

- `-webkit-tap-highlight-color: transparent` - Remove tap flash
- `-webkit-touch-callout: none` - Disable callout menu
- `-webkit-user-select: none` - Prevent text selection during gestures
- `overscroll-behavior-y: none` - Prevent pull-to-refresh on web apps

### Chrome Android:

- `touch-action: pan-y` - Allow vertical scroll, handle horizontal gestures in JS
- `overflow-scrolling: touch` - Enable momentum scrolling

## Testing Checklist

Test animations on these devices minimum:

- [ ] iPhone 12/13/14 (A14 chip - modern baseline)
- [ ] iPhone SE 2020 (A13 - budget device)
- [ ] Mid-range Android (Pixel 6a, Samsung A54)
- [ ] Low-end Android (Samsung A14, Xiaomi Redmi)

### DevTools Testing:

1. Chrome DevTools → Performance tab → Record during animation
2. Look for:
   - Frame drops (should maintain 60fps = 16.6ms per frame)
   - Long tasks (>50ms should be split)
   - Layout thrashing (multiple forced reflows)
   - Layer promotion issues

3. Lighthouse audit:
   - "Avoid non-composited animations" should pass
   - "Reduce unused JavaScript" (check Framer Motion tree-shaking)
