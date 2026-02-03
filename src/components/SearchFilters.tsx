import { MapPin, Calendar, Grid3X3, Search } from "lucide-react";
import { Button } from "@/components/ui/button";

export const SearchFilters = () => {
  return (
    <div className="bg-card rounded-2xl event-card-shadow p-2 flex flex-col lg:flex-row gap-2">
      {/* Location */}
      <div className="flex-1 flex items-center gap-3 px-4 py-3 rounded-xl hover:bg-secondary/50 transition-colors cursor-pointer">
        <MapPin className="w-5 h-5 text-primary" />
        <div className="flex-1">
          <p className="text-xs text-muted-foreground font-medium">Ubicación</p>
          <p className="text-sm font-semibold text-foreground">Ciudad de México</p>
        </div>
      </div>

      <div className="hidden lg:block w-px bg-border" />

      {/* Category */}
      <div className="flex-1 flex items-center gap-3 px-4 py-3 rounded-xl hover:bg-secondary/50 transition-colors cursor-pointer">
        <Grid3X3 className="w-5 h-5 text-primary" />
        <div className="flex-1">
          <p className="text-xs text-muted-foreground font-medium">Categoría</p>
          <p className="text-sm font-semibold text-foreground">Todas las categorías</p>
        </div>
      </div>

      <div className="hidden lg:block w-px bg-border" />

      {/* Date */}
      <div className="flex-1 flex items-center gap-3 px-4 py-3 rounded-xl hover:bg-secondary/50 transition-colors cursor-pointer">
        <Calendar className="w-5 h-5 text-primary" />
        <div className="flex-1">
          <p className="text-xs text-muted-foreground font-medium">Fecha</p>
          <p className="text-sm font-semibold text-foreground">Cualquier fecha</p>
        </div>
      </div>

      {/* Search Button */}
      <Button size="lg" className="h-14 px-8 rounded-xl">
        <Search className="w-5 h-5" />
        <span className="hidden sm:inline">Buscar</span>
      </Button>
    </div>
  );
};
