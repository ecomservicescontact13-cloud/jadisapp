# Animation Presets Library

## Complete Animation Components (Copy-Paste Ready)

### PageTransition Wrapper

```tsx
// PageTransition.tsx - Drop-in page transition wrapper
import { motion, AnimatePresence, type Variants } from 'framer-motion';
import { createContext, useContext, useState, useCallback } from 'react';

type TransitionType = 'slideRight' | 'slideUp' | 'fade' | 'scale' | 'flip';

const transitions: Record<TransitionType, { initial: object; animate: object; exit: object }> = {
  slideRight: {
    initial: { x: '100%', opacity: 0 },
    animate: { x: 0, opacity: 1, transition: { type: 'spring', stiffness: 300, damping: 30 } },
    exit: { x: '-30%', opacity: 0, transition: { duration: 0.2 } }
  },
  slideUp: {
    initial: { y: '100%', opacity: 0 },
    animate: { y: 0, opacity: 1, transition: { type: 'spring', stiffness: 400, damping: 35 } },
    exit: { y: '100%', transition: { type: 'spring', stiffness: 300, damping: 30 } }
  },
  fade: {
    initial: { opacity: 0 },
    animate: { opacity: 1, transition: { duration: 0.25 } },
    exit: { opacity: 0, transition: { duration: 0.15 } }
  },
  scale: {
    initial: { scale: 0.9, opacity: 0 },
    animate: { scale: 1, opacity: 1, transition: { type: 'spring', stiffness: 350, damping: 30 } },
    exit: { scale: 0.95, opacity: 0, transition: { duration: 0.2 } }
  },
  flip: {
    initial: { rotateY: 90, opacity: 0 },
    animate: { rotateY: 0, opacity: 1, transition: { duration: 0.4 } },
    exit: { rotateY: -90, opacity: 0, transition: { duration: 0.3 } }
  }
};

export const PageTransition = ({ 
  children, 
  type = 'slideRight',
  className = ''
}: { 
  children: React.ReactNode; 
  type?: TransitionType;
  className?: string;
}) => {
  const t = transitions[type];
  return (
    <motion.div
      initial={t.initial}
      animate={t.animate}
      exit={t.exit}
      className={className}
      style={{ willChange: 'transform, opacity' }}
    >
      {children}
    </motion.div>
  );
};
```

### AnimatedList Component

```tsx
// AnimatedList.tsx - Self-contained animated list
import { motion, type Variants } from 'framer-motion';

const listVariants: Variants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.06, delayChildren: 0.05 }
  }
};

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 16, scale: 0.97 },
  show: { 
    opacity: 1, 
    y: 0, 
    scale: 1,
    transition: { type: 'spring', stiffness: 500, damping: 28 }
  }
};

export const AnimatedList = ({ 
  children, 
  className = '' 
}: { 
  children: React.ReactNode; 
  className?: string;
}) => (
  <motion.div
    variants={listVariants}
    initial="hidden"
    animate="show"
    className={className}
  >
    {children}
  </motion.div>
);

export const AnimatedListItem = ({ 
  children, 
  className = '' 
}: { 
  children: React.ReactNode; 
  className?: string;
}) => (
  <motion.div variants={itemVariants} className={className}>
    {children}
  </motion.div>
);
```

### Skeleton Loading Screen

```tsx
// SkeletonLoader.tsx - Shimmer loading effect
import { motion } from 'framer-motion';

const shimmer = {
  hidden: { x: '-100%' },
  visible: { 
    x: '100%',
    transition: { repeat: Infinity, duration: 1.5, ease: 'linear' }
  }
};

export const SkeletonCard = () => (
  <div className="rounded-2xl bg-muted p-4 space-y-3 overflow-hidden relative">
    <div className="h-4 bg-muted-foreground/20 rounded w-3/4 relative overflow-hidden">
      <motion.div
        variants={shimmer}
        initial="hidden"
        animate="visible"
        className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent"
      />
    </div>
    <div className="h-3 bg-muted-foreground/20 rounded w-1/2 relative overflow-hidden">
      <motion.div
        variants={shimmer}
        initial="hidden"
        animate="visible"
        className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent"
      />
    </div>
  </div>
);

export const SkeletonScreen = ({ count = 5 }: { count?: number }) => (
  <div className="space-y-3 px-4">
    {Array.from({ length: count }, (_, i) => (
      <SkeletonCard key={i} />
    ))}
  </div>
);
```

### AnimatedCounter

```tsx
// AnimatedCounter.tsx - Number counting animation
import { useEffect, useRef } from 'react';
import { useInView, motion, useMotionValue, useSpring, animate } from 'framer-motion';

export const AnimatedCounter = ({ 
  value, 
  duration = 1.5,
  className = ''
}: { 
  value: number; 
  duration?: number;
  className?: string;
}) => {
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true });
  
  useEffect(() => {
    if (!isInView || !ref.current) return;
    
    const controls = animate(0, value, {
      duration,
      ease: 'easeOut',
      onUpdate: (v) => {
        if (ref.current) {
          ref.current.textContent = Math.round(v).toLocaleString();
        }
      }
    });
    
    return () => controls.stop();
  }, [isInView, value, duration]);
  
  return <span ref={ref} className={className}>0</span>;
};

// Usage: <AnimatedCounter value={42} className="text-2xl font-bold" />
```

### Toast/Notification System

```tsx
// Toast.tsx - Slide-in toast notification
import { motion, AnimatePresence } from 'framer-motion';
import { useState, useEffect, createContext, useContext, useCallback } from 'react';
import { CheckCircle, AlertCircle, X } from 'lucide-react';

interface Toast {
  id: string;
  message: string;
  type: 'success' | 'error' | 'info';
}

const ToastContext = createContext<{
  addToast: (message: string, type?: Toast['type']) => void;
} | null>(null);

export const ToastProvider = ({ children }: { children: React.ReactNode }) => {
  const [toasts, setToasts] = useState<Toast[]>([]);
  
  const addToast = useCallback((message: string, type: Toast['type'] = 'info') => {
    const id = Math.random().toString(36).substring(7);
    setToasts(prev => [...prev, { id, message, type }]);
    setTimeout(() => {
      setToasts(prev => prev.filter(t => t.id !== id));
    }, 4000);
  }, []);
  
  return (
    <ToastContext.Provider value={{ addToast }}>
      {children}
      <div className="fixed top-4 left-4 right-4 z-50 space-y-2 pointer-events-none">
        <AnimatePresence mode="popLayout">
          {toasts.map((toast) => (
            <motion.div
              key={toast.id}
              layout
              initial={{ opacity: 0, y: -40, scale: 0.9 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, x: 100, scale: 0.9 }}
              transition={{ type: 'spring', stiffness: 400, damping: 25 }}
              className={`pointer-events-auto mx-auto max-w-sm rounded-xl px-4 py-3 shadow-lg flex items-center gap-3
                ${toast.type === 'success' ? 'bg-green-500 text-white' : ''}
                ${toast.type === 'error' ? 'bg-red-500 text-white' : ''}
                ${toast.type === 'info' ? 'bg-foreground text-background' : ''}`}
            >
              {toast.type === 'success' && <CheckCircle size={18} />}
              {toast.type === 'error' && <AlertCircle size={18} />}
              <span className="flex-1 text-sm font-medium">{toast.message}</span>
              <button onClick={() => setToasts(prev => prev.filter(t => t.id !== toast.id))}>
                <X size={16} />
              </button>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </ToastContext.Provider>
  );
};

export const useToast = () => {
  const context = useContext(ToastContext);
  if (!context) throw new Error('useToast must be used within ToastProvider');
  return context;
};
```

### Breathing/Pulse Animation

For meditation, focus, or loading states:

```tsx
// BreathingAnimation.tsx
import { motion } from 'framer-motion';

export const BreathingCircle = ({ 
  size = 120, 
  duration = 4,
  className = '' 
}: { 
  size?: number; 
  duration?: number;
  className?: string;
}) => (
  <motion.div
    className={`rounded-full bg-primary/20 ${className}`}
    style={{ width: size, height: size }}
    animate={{
      scale: [1, 1.15, 1],
      opacity: [0.6, 0.3, 0.6],
    }}
    transition={{
      duration,
      repeat: Infinity,
      ease: 'easeInOut',
    }}
  />
);

// Pulsing ring for active states
export const PulseRing = ({ 
  children, 
  className = '' 
}: { 
  children: React.ReactNode; 
  className?: string;
}) => (
  <div className={`relative ${className}`}>
    <motion.div
      className="absolute inset-0 rounded-full bg-primary/30"
      animate={{ scale: [1, 1.5], opacity: [0.5, 0] }}
      transition={{ duration: 1.5, repeat: Infinity }}
    />
    {children}
  </div>
);
```

### Confetti Celebration

For achievement completions:

```tsx
// Confetti.tsx - Celebration burst
import { motion } from 'framer-motion';
import { useState, useEffect } from 'react';

const colors = ['#c4a35a', '#22c55e', '#3b82f6', '#f59e0b', '#ef4444', '#8b5cf6'];

export const Confetti = ({ active }: { active: boolean }) => {
  if (!active) return null;
  
  return (
    <div className="fixed inset-0 pointer-events-none z-50 overflow-hidden">
      {Array.from({ length: 40 }, (_, i) => (
        <motion.div
          key={i}
          className="absolute w-2 h-2 rounded-sm"
          style={{
            left: `${Math.random() * 100}%`,
            top: -10,
            backgroundColor: colors[i % colors.length],
          }}
          animate={{
            y: [0, window.innerHeight + 20],
            x: [0, (Math.random() - 0.5) * 200],
            rotate: [0, Math.random() * 720],
            opacity: [1, 1, 0],
          }}
          transition={{
            duration: 2 + Math.random() * 2,
            ease: 'easeOut',
            delay: Math.random() * 0.5,
          }}
        />
      ))}
    </div>
  );
};
```

## Swipeable Components

### SwipeableListItem

```tsx
// SwipeableListItem.tsx - Swipe to reveal actions
import { motion, useMotionValue, useTransform, animate } from 'framer-motion';
import { useState } from 'react';
import { Trash2, Edit } from 'lucide-react';

export const SwipeableListItem = ({ 
  children, 
  onDelete, 
  onEdit 
}: { 
  children: React.ReactNode; 
  onDelete?: () => void;
  onEdit?: () => void;
}) => {
  const x = useMotionValue(0);
  const [isOpen, setIsOpen] = useState(false);
  
  const background = useTransform(
    x,
    [-150, -75, 0, 75, 150],
    ['#ef4444', '#ef4444', '#f5f5f5', '#3b82f6', '#3b82f6']
  );
  
  const handleDragEnd = (_: any, info: any) => {
    if (info.offset.x < -100) {
      animate(x, -80, { type: 'spring', stiffness: 400, damping: 30 });
      setIsOpen(true);
    } else if (info.offset.x > 100) {
      animate(x, 80, { type: 'spring', stiffness: 400, damping: 30 });
      setIsOpen(true);
    } else {
      animate(x, 0, { type: 'spring', stiffness: 400, damping: 30 });
      setIsOpen(false);
    }
  };
  
  return (
    <div className="relative overflow-hidden rounded-xl">
      {/* Background actions */}
      <div className="absolute inset-0 flex justify-between items-center px-4 bg-muted">
        {onEdit && (
          <button onClick={onEdit} className="p-2 bg-blue-500 rounded-lg">
            <Edit size={20} className="text-white" />
          </button>
        )}
        {onDelete && (
          <button onClick={onDelete} className="p-2 bg-red-500 rounded-lg">
            <Trash2 size={20} className="text-white" />
          </button>
        )}
      </div>
      
      {/* Foreground content */}
      <motion.div
        style={{ x }}
        drag="x"
        dragConstraints={{ left: -150, right: 150 }}
        dragElastic={0.1}
        onDragEnd={handleDragEnd}
        className="relative bg-white"
      >
        {children}
      </motion.div>
    </div>
  );
};
```
