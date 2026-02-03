import { Search } from "lucide-react";

export const SearchBar = () => {
  return (
    <div className="flex items-center gap-3 max-w-2xl mx-auto">
      <div className="flex-1 relative">
        <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
        <input
          type="text"
          placeholder="Search events, venues..."
          className="w-full bg-secondary/50 border border-border rounded-xl py-3.5 pl-12 pr-4 text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary transition-all"
        />
      </div>
    </div>
  );
};