/**
 * Mobile App Shell Template
 * 
 * A production-ready mobile app shell with:
 * - Bottom navigation with animated tabs
 * - Page transition animations
 * - Safe area support for notched devices
 * - Scroll behavior optimization
 * 
 * Drop this into your React project as a starting point
 * for any mobile app reproduction from screenshots.
 */

import { useState, type ReactNode } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Home, BarChart3, Settings, User, type LucideIcon } from 'lucide-react';

// Types
interface Tab {
  id: string;
  label: string;
  icon: LucideIcon;
  component: ReactNode;
}

interface AppShellProps {
  /** App title shown in header */
  title?: string;
  /** Define your tabs/screens here */
  tabs?: Tab[];
  /** Custom header component */
  header?: ReactNode;
  /** Background color class */
  bgColor?: string;
}

// Default tabs as example
const defaultTabs: Tab[] = [
  {
    id: 'home',
    label: 'Accueil',
    icon: Home,
    component: <div className="p-4 text-center text-muted-foreground">Home Screen</div>,
  },
  {
    id: 'stats',
    label: 'Stats',
    icon: BarChart3,
    component: <div className="p-4 text-center text-muted-foreground">Stats Screen</div>,
  },
  {
    id: 'profile',
    label: 'Profil',
    icon: User,
    component: <div className="p-4 text-center text-muted-foreground">Profile Screen</div>,
  },
  {
    id: 'settings',
    label: 'Reglages',
    icon: Settings,
    component: <div className="p-4 text-center text-muted-foreground">Settings Screen</div>,
  },
];

// Page transition variants
const pageVariants = {
  initial: { opacity: 0, x: 20 },
  animate: { 
    opacity: 1, 
    x: 0,
    transition: { type: 'spring', stiffness: 400, damping: 33 }
  },
  exit: { 
    opacity: 0, 
    x: -20,
    transition: { duration: 0.15 }
  },
};

export function AppShell({ 
  title = 'App',
  tabs = defaultTabs,
  header,
  bgColor = 'bg-background',
}: AppShellProps) {
  const [activeTab, setActiveTab] = useState(tabs[0]?.id ?? '');
  const activeTabData = tabs.find(t => t.id === activeTab);

  return (
    <div className={`mx-auto max-w-[430px] min-h-screen ${bgColor} relative isolate`}>
      {/* Status bar spacer for notched devices */}
      <div className="h-[env(safe-area-inset-top)]" />
      
      {/* Header */}
      {header || (
        <header className="sticky top-0 z-40 bg-background/80 backdrop-blur-md border-b px-4 h-14 flex items-center">
          <h1 className="text-lg font-semibold">{title}</h1>
        </header>
      )}

      {/* Main content with page transitions */}
      <main className="pb-20 overflow-y-auto">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={activeTab}
            variants={pageVariants}
            initial="initial"
            animate="animate"
            exit="exit"
            className="will-change-transform"
          >
            {activeTabData?.component}
          </motion.div>
        </AnimatePresence>
      </main>

      {/* Bottom Navigation */}
      <nav className="fixed bottom-0 left-0 right-0 z-50 flex justify-center">
        <div className="w-full max-w-[430px] bg-background/90 backdrop-blur-lg border-t">
          {/* Safe area spacer */}
          <div className="flex justify-around items-center h-16 px-2">
            {tabs.map((tab) => {
              const isActive = activeTab === tab.id;
              const Icon = tab.icon;
              
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`
                    relative flex flex-col items-center justify-center gap-1 
                    px-3 py-2 rounded-xl transition-colors min-w-[64px]
                    ${isActive ? 'text-primary' : 'text-muted-foreground'}
                    active:scale-95
                  `}
                >
                  <div className="relative">
                    <Icon 
                      size={22} 
                      strokeWidth={isActive ? 2.5 : 1.5}
                      className="transition-all"
                    />
                    {/* Active indicator dot */}
                    {isActive && (
                      <motion.div
                        layoutId="activeTab"
                        className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-1 h-1 bg-primary rounded-full"
                        transition={{ type: 'spring', stiffness: 500, damping: 30 }}
                      />
                    )}
                  </div>
                  <span className={`text-[10px] font-medium leading-none ${isActive ? 'opacity-100' : 'opacity-70'}`}>
                    {tab.label}
                  </span>
                  
                  {/* Press ripple effect */}
                  {isActive && (
                    <motion.div
                      layoutId="tabHighlight"
                      className="absolute inset-0 bg-primary/5 rounded-xl -z-10"
                      transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                    />
                  )}
                </button>
              );
            })}
          </div>
          {/* Home indicator spacer */}
          <div className="h-[env(safe-area-inset-bottom)]" />
        </div>
      </nav>
    </div>
  );
}

export default AppShell;
