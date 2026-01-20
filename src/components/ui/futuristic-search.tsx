import { useState, useRef, useEffect } from 'react';
import { Search, X, Sparkles } from 'lucide-react';
import { cn } from '@/lib/utils';

interface FuturisticSearchProps {
  className?: string;
  placeholder?: string;
  onSearch?: (query: string) => void;
}

export function FuturisticSearch({ className, placeholder = "Search products...", onSearch }: FuturisticSearchProps) {
  const [isExpanded, setIsExpanded] = useState(false);
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isExpanded && inputRef.current) {
      inputRef.current.focus();
    }
  }, [isExpanded]);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (query.trim() && onSearch) {
      onSearch(query.trim());
    }
  };

  const handleClear = () => {
    setQuery('');
    if (inputRef.current) {
      inputRef.current.focus();
    }
  };

  return (
    <div className={cn(
      "relative transition-all duration-500 ease-out",
      isExpanded ? "w-64 sm:w-80" : "w-12",
      className
    )}>
      {/* Animated background glow */}
      <div className={cn(
        "absolute inset-0 rounded-2xl transition-all duration-500 opacity-0",
        isExpanded && "opacity-100 bg-gradient-to-r from-primary/20 via-accent/20 to-primary/20 blur-xl"
      )} />
      
      <form onSubmit={handleSearch} className="relative">
        <div className={cn(
          "relative flex items-center transition-all duration-500 rounded-2xl border backdrop-blur-md",
          isExpanded 
            ? "bg-background/80 border-primary/30 shadow-lg" 
            : "bg-secondary/50 border-transparent hover:border-primary/20 hover:bg-secondary/70"
        )}>
          {/* Search Input */}
          {isExpanded && (
            <input
              ref={inputRef}
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={placeholder}
              className="flex-1 h-12 px-4 bg-transparent text-foreground placeholder-muted-foreground outline-none text-sm"
              onBlur={() => {
                if (!query.trim()) {
                  setTimeout(() => setIsExpanded(false), 200);
                }
              }}
            />
          )}

          {/* Search Icon Button */}
          <button
            type={isExpanded ? "submit" : "button"}
            onClick={() => !isExpanded && setIsExpanded(true)}
            className={cn(
              "flex items-center justify-center transition-all duration-300",
              isExpanded ? "w-12 h-12" : "w-12 h-12"
            )}
          >
            <div className="relative">
              {/* Animated sparkles around search icon */}
              <div className="absolute inset-0 flex items-center justify-center">
                <Sparkles className={cn(
                  "w-4 h-4 text-primary animate-pulse",
                  isExpanded && "animate-spin-slow"
                )} />
              </div>
              
              {/* Main search icon */}
              <Search className={cn(
                "w-5 h-5 text-primary transition-all duration-300 relative z-10",
                isExpanded && "text-primary"
              )} />
            </div>
          </button>

          {/* Clear button when expanded and has text */}
          {isExpanded && query && (
            <button
              type="button"
              onClick={handleClear}
              className="flex items-center justify-center w-8 h-8 mr-2 rounded-lg hover:bg-muted transition-colors"
            >
              <X className="w-4 h-4 text-muted-foreground" />
            </button>
          )}
        </div>

        {/* Animated border effect when expanded */}
        {isExpanded && (
          <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-primary via-accent to-primary p-[1px] -z-10">
            <div className="w-full h-full rounded-2xl bg-background/80" />
          </div>
        )}
      </form>
    </div>
  );
}
