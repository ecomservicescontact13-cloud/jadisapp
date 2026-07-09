---
name: mobile-motion-design
description: Create fluid, premium motion design animations for mobile web applications. Use when building mobile apps that require native-feeling animations, micro-interactions, page transitions, scroll-triggered effects, spring physics, and gesture-based interactions. Covers Framer Motion, CSS animations, and mobile-optimized motion patterns.
---

# Mobile Motion Design

Create native-feeling, fluid animations for mobile web applications.

## Core Principles

- **60fps everywhere**: All animations must run at 60 frames per second on mid-tier mobile devices
- **Purposeful motion**: Every animation guides attention or provides feedback, never decorative-only
- **Responsive to gestures**: Animations must follow the user's finger with 1:1 tracking
- **Spring physics**: Use spring-based animations for natural, organic feel instead of linear easing
- **Respect reduced motion**: Always support `prefers-reduced-motion` media query

## Animation Categories

### 1. Page Transitions

Between-screen navigation with native app feel:

```tsx
import { motion, AnimatePresence } from 'framer-motion';

// Slide from right (push navigation)
const pageVariants = {
  initial: { x: '100%', opacity: 0 },
  animate: { 
    x: 0, 
    opacity: 1,
    transition: { type: 'spring', stiffness: 300, damping: 30 }
  },
  exit: { 
    x: '-30%', 
    opacity: 0.5,
    transition: { duration: 0.2 }
  }
};

// Fade up (modal presentation)
const modalVariants = {
  initial: { y: '100%', opacity: 0 },
  animate: { 
    y: 0, 
    opacity: 1,
    transition: { type: 'spring', stiffness: 400, damping: 35 }
  },
  exit: { 
    y: '100%',
    transition: { type: 'spring', stiffness: 300, damping: 30 }
  }
};

// Cross-fade (tab switching)
const fadeVariants = {
  initial: { opacity: 0 },
  animate: { opacity: 1, transition: { duration: 0.2 } },
  exit: { opacity: 0, transition: { duration: 0.15 } }
};
```

### 2. List Item Entrances

Staggered reveals for lists and cards:

```tsx
const containerVariants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.05, delayChildren: 0.1 }
  }
};

const itemVariants = {
  hidden: { opacity: 0, y: 20, scale: 0.95 },
  show: { 
    opacity: 1, 
    y: 0, 
    scale: 1,
    transition: { type: 'spring', stiffness: 400, damping: 25 }
  }
};

// Usage
<motion.div variants={containerVariants} initial="hidden" animate="show">
  {items.map((item) => (
    <motion.div key={item.id} variants={itemVariants}>
      {item.content}
    </motion.div>
  ))}
</motion.div>
```

### 3. Micro-interactions

Button press, tap feedback, state changes:

```tsx
// Button with press feedback
<motion.button
  whileTap={{ scale: 0.96 }}
  whileHover={{ scale: 1.02 }}
  transition={{ type: 'spring', stiffness: 400, damping: 20 }}
  className="px-6 py-3 bg-primary text-white rounded-xl font-medium"
>
  Confirm
</motion.button>

// Checkbox with bounce
<motion.div
  animate={checked ? { scale: [1, 1.2, 1] } : { scale: 1 }}
  transition={{ duration: 0.2 }}
>
  <Checkbox checked={checked} />
</motion.div>

// Favorite/like heart burst
<motion.button
  whileTap={{ scale: 0.8 }}
  animate={liked ? { 
    scale: [1, 1.3, 1],
  } : {}}
  transition={{ type: 'spring', stiffness: 500, damping: 15 }}
>
  <Heart fill={liked ? 'red' : 'none'} color={liked ? 'red' : 'gray'} />
</motion.button>

// Toggle switch
<motion.div
  className="w-12 h-7 rounded-full p-0.5 cursor-pointer"
  style={{ backgroundColor: enabled ? '#22c55e' : '#e5e5e5' }}
  onClick={() => setEnabled(!enabled)}
  layout
>
  <motion.div
    className="w-6 h-6 bg-white rounded-full shadow-md"
    animate={{ x: enabled ? 20 : 0 }}
    transition={{ type: 'spring', stiffness: 500, damping: 30 }}
  />
</motion.div>
```

### 4. Scroll-Triggered Animations

Reveal on scroll with intersection observer:

```tsx
import { useInView } from 'framer-motion';

const ScrollReveal = ({ children }: { children: React.ReactNode }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-50px' });
  
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 30 }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
      transition={{ duration: 0.5, ease: 'easeOut' }}
    >
      {children}
    </motion.div>
  );
};

// Parallax header
const ParallaxHeader = ({ scrollY }: { scrollY: MotionValue<number> }) => {
  const y = useTransform(scrollY, [0, 200], [0, 100]);
  const opacity = useTransform(scrollY, [0, 150], [1, 0]);
  
  return (
    <motion.div style={{ y, opacity }} className="relative h-64">
      <img src="/header.jpg" className="w-full h-full object-cover" />
    </motion.div>
  );
};
```

### 5. Gesture-Based Interactions

Swipe, pan, drag with physics:

```tsx
// Swipeable card (like/dislike)
<motion.div
  drag="x"
  dragConstraints={{ left: 0, right: 0 }}
  dragElastic={0.8}
  onDragEnd={(e, info) => {
    if (info.offset.x > 100) onLike();
    if (info.offset.x < -100) onDislike();
  }}
  whileDrag={{ scale: 1.05, rotate: (info) => info.offset.x * 0.05 }}
  className="rounded-2xl bg-white shadow-lg p-6"
>
  {cardContent}
</motion.div>

// Pull-to-refresh
<motion.div
  drag="y"
  dragConstraints={{ top: 0, bottom: 0 }}
  dragElastic={0.3}
  onDragEnd={(e, info) => {
    if (info.offset.y > 80) onRefresh();
  }}
>
  <motion.div
    animate={{ rotate: isRefreshing ? 360 : 0 }}
    transition={{ repeat: isRefreshing ? Infinity : 0, duration: 1 }}
  >
    <RefreshCw size={24} />
  </motion.div>
  {content}
</motion.div>

// Bottom sheet with drag handle
<motion.div
  drag="y"
  dragConstraints={{ top: 0, bottom: height }}
  dragElastic={0.1}
  onDragEnd={(e, info) => {
    if (info.offset.y > 100) onClose();
  }}
  className="fixed bottom-0 left-0 right-0 bg-white rounded-t-3xl"
>
  <div className="w-12 h-1 bg-gray-300 rounded-full mx-auto my-3" />
  {content}
</motion.div>
```

### 6. Number Animations

Counting and progress animations:

```tsx
// Animated counter
const AnimatedNumber = ({ value }: { value: number }) => {
  const nodeRef = useRef<HTMLSpanElement>(null);
  
  useEffect(() => {
    const node = nodeRef.current;
    if (!node) return;
    
    const controls = animate(0, value, {
      duration: 0.8,
      ease: 'easeOut',
      onUpdate: (v) => {
        node.textContent = Math.round(v).toString();
      }
    });
    
    return () => controls.stop();
  }, [value]);
  
  return <span ref={nodeRef}>0</span>;
};

// Circular progress with SVG animation
<motion.circle
  cx="50" cy="50" r="45"
  fill="none" stroke="currentColor" strokeWidth="8" strokeLinecap="round"
  initial={{ pathLength: 0 }}
  animate={{ pathLength: progress / 100 }}
  transition={{ duration: 1, ease: 'easeOut' }}
/>
```

## Timing Guidelines

| Animation Type | Duration | Easing |
|---|---|---|
| Button press | 100-150ms | Spring (stiff: 400, damp: 25) |
| Page transition | 300-400ms | Spring (stiff: 300, damp: 30) |
| List stagger | 50ms delay | Spring (stiff: 400, damp: 25) |
| Modal/sheet | 350-450ms | Spring (stiff: 400, damp: 35) |
| Scroll reveal | 400-600ms | EaseOut |
| Number count | 800ms | EaseOut |
| Toast/snackbar | 300ms in, 5s hold, 300ms out | Spring in, ease out |

## Performance Rules

- Use `transform` and `opacity` only for animations (GPU-composited properties)
- Avoid animating `width`, `height`, `top`, `left`, `margin`, `padding`
- Use `will-change` sparingly, only on actively animating elements
- Remove `will-change` after animation completes
- Use CSS containment: `contain: layout style paint` on animated containers
- Debounce scroll handlers to 16ms (1 frame)
- Use `requestAnimationFrame` for custom JavaScript animations
- Prefer `framer-motion` for React components, CSS animations for simple cases

## Reduced Motion Support

```tsx
const prefersReducedMotion = 
  typeof window !== 'undefined' && 
  window.matchMedia('(prefers-reduced-motion: reduce)').matches;

const animationProps = prefersReducedMotion 
  ? {} 
  : { initial: { opacity: 0 }, animate: { opacity: 1 } };

<motion.div {...animationProps} />
```

Or use Framer Motion's built-in support:

```tsx
import { MotionConfig } from 'framer-motion';

<MotionConfig reducedMotion="user">
  <App />
</MotionConfig>
```

## Easing Reference

```
Native-feeling easings:
- Spring: type: "spring", stiffness: 300-500, damping: 25-35
- EaseOut: [0, 0, 0.2, 1] - Good for entrances
- EaseInOut: [0.4, 0, 0.2, 1] - Good for toggles
- Decelerate: cubic-bezier(0, 0.55, 0.45, 1) - Natural stop
- Anticipate: Slight overshoot before settling
```
