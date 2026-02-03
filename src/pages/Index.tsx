import { Header } from "@/components/Header";
import { EventCard } from "@/components/EventCard";
import { HeroCarousel } from "@/components/HeroCarousel";
import { SearchBar } from "@/components/SearchBar";
import MapPage from "./MapPage";
import { allEvents, EventData } from "@/data/events";
import { SlidersHorizontal, ChevronDown } from "lucide-react";
import { useState, useCallback, useEffect } from "react";
import { FiltersAndSort } from "@/components/FiltersAndSort";
import {
  Dialog,
  DialogContent,
  DialogOverlay,
} from "@/components/ui/dialog";
import type { FilterType, SortOption, FilterState } from "@/types";
import { useEventInteractions } from "@/hooks/useEventInteractions";

const Index = () => {
  const [filteredEvents, setFilteredEvents] = useState<EventData[]>(allEvents);
  const [activeFilter, setActiveFilter] = useState<FilterType>('all');
  const [sortOption, setSortOption] = useState<SortOption>('date');
  const [showMap, setShowMap] = useState(false);
  const [filtersOpen, setFiltersOpen] = useState(false);
  const { isAttending, isSaved } = useEventInteractions();

  const applyFilters = useCallback((filters: FilterState & { sortBy?: SortOption; priceRange?: string }) => {
    let events = allEvents;
    
    // Apply the active filter
    switch(activeFilter) {
      case 'underground':
        events = events.filter(event => event.title.toLowerCase().includes('underground') || 
                                      event.venue.toLowerCase().includes('underground') ||
                                      event.title.toLowerCase().includes('bajo'));
        break;
      case 'nightclub':
        events = events.filter(event => event.venue.toLowerCase().includes('club') || 
                                      event.venue.toLowerCase().includes('nightclub') ||
                                      event.title.toLowerCase().includes('club'));
        break;
      case 'electronic':
        events = events.filter(event => event.title.toLowerCase().includes('edm') || 
                                      event.title.toLowerCase().includes('electronic') || 
                                      event.title.toLowerCase().includes('techno') ||
                                      event.venue.toLowerCase().includes('electronic'));
        break;
      case 'discover':
        // For discover, show promoted events or events with influencers
        events = events.filter(event => event.isPromoted || event.hasInfluencer);
        break;
      default:
        // No filtering for 'all'
        break;
    }
    
    // Apply price range filter
    if (filters?.priceRange && filters.priceRange !== 'all') {
      events = events.filter(event => {
        const priceNum = parseFloat(event.price.replace(/[^\d.-]/g, '')) || 0;
        const isFree = event.isFree || event.price === '$0' || priceNum === 0;
        
        switch(filters.priceRange) {
          case 'free':
            return isFree;
          case '0-500':
            return !isFree && priceNum >= 0 && priceNum <= 500;
          case '500-1k':
            return priceNum > 500 && priceNum <= 1000;
          case '1k+':
            return priceNum > 1000;
          default:
            return true;
        }
      });
    }
    
    // Apply sorting based on selected option (use filters.sortBy if provided, otherwise use sortOption state)
    const currentSort = filters?.sortBy || sortOption;
    switch(currentSort) {
      case 'date':
        events = [...events].sort((a, b) => {
          const dateA = new Date(a.date);
          const dateB = new Date(b.date);
          return dateA.getTime() - dateB.getTime();
        });
        break;
      case 'price':
        events = [...events].sort((a, b) => {
          // Extract numeric value from price string (e.g., "$850" -> 850)
          const priceA = parseFloat(a.price.replace(/[^\d.-]/g, '')) || 0;
          const priceB = parseFloat(b.price.replace(/[^\d.-]/g, '')) || 0;
          return priceA - priceB;
        });
        break;
      case 'popularity':
        events = [...events].sort((a, b) => b.attendees - a.attendees);
        break;
    }
    
    if (filters && "minAttendees" in filters && typeof filters.minAttendees === 'number') {
      const minAttendees = filters.minAttendees as number;
      events = events.filter(event => event.attendees >= minAttendees);
    }
    
    setFilteredEvents(events);
  }, [activeFilter, sortOption]);

  // Re-apply filters when activeFilter or sortOption changes
  useEffect(() => {
    applyFilters({});
  }, [applyFilters]);

  const handleFilterChange = (filterType: FilterType) => {
    setActiveFilter(filterType);
  };

  const toggleMap = () => {
    setShowMap(!showMap);
  };

  const handleApplyFilters = (filters: FilterState & { sortBy?: SortOption; priceRange?: string }) => {
    if (filters.sortBy) {
      setSortOption(filters.sortBy);
    }
    applyFilters(filters);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-black via-gray-900 to-black">
      <Header 
        onMapToggle={toggleMap} 
        showMap={showMap} 
        activeFilter={activeFilter}
        onFilterChange={handleFilterChange}
      />

      {/* Main Content */}
      <main className="mx-auto px-6 lg:px-32 py-6 lg:py-8">
        {/* Search Bar */}
        <div className="mb-8">
          <SearchBar />
        </div>

        {/* Hero Carousel or Map */}
        <div className="mb-8">
          {showMap ? (
            <MapPage />
          ) : (
            <HeroCarousel />
          )}
        </div>

        {/* Events Count & Filters */}
        {!showMap && (
          <div className="backdrop-blur-md bg-white/5 border border-white/10 rounded-xl p-4 mb-6">
            <div className="flex flex-wrap items-center gap-3">
              <span className="text-sm leading-5">
                <span className="font-semibold text-white">{filteredEvents.length}</span>
                <span className="text-[hsl(0,0%,55%)] font-normal ml-1">de {allEvents.length} eventos</span>
              </span>
              <div className="h-5 w-px bg-white/10"></div>
              <Dialog open={filtersOpen} onOpenChange={setFiltersOpen}>
                <button 
                  onClick={() => setFiltersOpen(true)}
                  className="flex items-center gap-2.5 px-4 py-2 bg-[hsl(0,0%,18%)] border border-[hsl(0,0%,22%)] rounded-md text-white hover:bg-[hsl(0,0%,20%)] transition-colors"
                >
                  <SlidersHorizontal className="w-4 h-4 text-white" />
                  <span className="text-sm font-medium text-white">Filtros y Ordenar</span>
                  <ChevronDown className="w-4 h-4 text-white" />
                </button>
                <DialogContent className="bg-black border-none p-0 max-w-md [&>button]:hidden">
                  <FiltersAndSort
                    onApply={(filters) => {
                      if (filters.sortBy) {
                        setSortOption(filters.sortBy);
                      }
                      handleApplyFilters(filters);
                      setFiltersOpen(false);
                    }}
                    onClose={() => setFiltersOpen(false)}
                  />
                </DialogContent>
              </Dialog>
            </div>
          </div>
        )}

        {/* Events Grid */}
        {!showMap && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredEvents.map((event) => (
              <EventCard 
                key={event.id} 
                {...event}
                isAttending={isAttending(event.id)}
                isSaved={isSaved(event.id)}
              />
            ))}
          </div>
        )}
      </main>
    </div>
  );
};

export default Index;