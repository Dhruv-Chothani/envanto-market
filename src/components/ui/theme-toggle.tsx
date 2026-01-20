import { useState, useEffect } from 'react';
import { useTheme } from 'next-themes';
import { Sun, Moon } from 'lucide-react';
import { Button } from './button';
import { cn } from '@/lib/utils';

export function ThemeToggle() {
  const [mounted, setMounted] = useState(false);
  const { theme, setTheme } = useTheme();

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return (
      <Button
        variant="ghost"
        size="icon"
        className="hover:bg-primary/10 hover:text-primary transition-all duration-300"
        disabled
      >
        <div className="w-5 h-5 animate-pulse bg-muted rounded" />
      </Button>
    );
  }

  const isDark = theme === 'dark';
  const isSystem = theme === 'system';
  const resolvedTheme = isSystem ? 
    (window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light') : 
    theme;
  const showMoon = resolvedTheme === 'dark';

  return (
    <Button
      variant="ghost"
      size="icon"
      onClick={() => setTheme(isDark ? 'light' : 'dark')}
      className={cn(
        "relative hover:bg-primary/10 hover:text-primary transition-all duration-300 group",
        "overflow-hidden"
      )}
      aria-label={`Switch to ${isDark ? 'light' : 'dark'} mode`}
    >
      {/* Animated background effect */}
      <div className="absolute inset-0 bg-gradient-to-r from-primary/20 to-accent/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-lg" />
      
      {/* Icon container with rotation animation */}
      <div className="relative w-5 h-5 transition-all duration-500 ease-in-out">
        <Sun 
          className={cn(
            "absolute inset-0 w-5 h-5 transition-all duration-500",
            showMoon 
              ? "opacity-0 rotate-90 scale-0" 
              : "opacity-100 rotate-0 scale-100"
          )} 
        />
        <Moon 
          className={cn(
            "absolute inset-0 w-5 h-5 transition-all duration-500",
            showMoon 
              ? "opacity-100 rotate-0 scale-100" 
              : "opacity-0 -rotate-90 scale-0"
          )} 
        />
      </div>

      {/* Subtle glow effect */}
      <div className={cn(
        "absolute inset-0 rounded-lg opacity-0 transition-opacity duration-300",
        showMoon 
          ? "bg-gradient-to-r from-neon-purple/20 to-neon-cyan/20 group-hover:opacity-100" 
          : "bg-gradient-to-r from-primary/20 to-accent/20 group-hover:opacity-100"
      )} />
    </Button>
  );
}
