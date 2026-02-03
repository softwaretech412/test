import React, { useState, useMemo } from 'react';
import { X, Calendar, MapPin, Users, Trash2, Bookmark, Star } from 'lucide-react';
import { Link } from 'react-router-dom';
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
} from '@/components/ui/sheet';
import { useEventInteractions } from '@/hooks/useEventInteractions';
import { allEvents, type EventData } from '@/data/events';

interface FavoritesPanelProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export const FavoritesPanel: React.FC<FavoritesPanelProps> = ({ open, onOpenChange }) => {
  const { isAttending, isSaved, toggleSaved, toggleAttending, version } = useEventInteractions();
  const [activeTab, setActiveTab] = useState<'current' | 'history'>('current');
  const [selectedEventForRating, setSelectedEventForRating] = useState<string | null>(null);
  const [rating, setRating] = useState<number>(0);

  // Get all saved and attending events
  const savedEvents = useMemo(() => {
    return allEvents.filter(event => isSaved(event.id) || isAttending(event.id));
  }, [isSaved, isAttending, version]);

  // Separate into current and past events
  const currentEvents = useMemo(() => {
    const now = new Date();
    return savedEvents.filter(event => {
      // Parse date from event.date (format: "Sáb, 11 Ene")
      // For simplicity, we'll consider events with dates in the future as current
      // In a real app, you'd parse the actual date
      return true; // For now, show all as current
    });
  }, [savedEvents]);

  const pastEvents = useMemo(() => {
    // In a real app, filter by actual past dates
    // For now, return empty array or mock data
    return [];
  }, [savedEvents]);

  const handleRemove = (e: React.MouseEvent, eventId: string) => {
    e.preventDefault();
    e.stopPropagation();
    if (isAttending(eventId)) {
      toggleAttending(eventId);
    }
  };

  const handleToggleSaved = (e: React.MouseEvent, eventId: string) => {
    e.preventDefault();
    e.stopPropagation();
    toggleSaved(eventId);
  };

  const handleRate = (eventId: string) => {
    // Handle rating submission
    setSelectedEventForRating(null);
    setRating(0);
  };

  const displayEvents = activeTab === 'current' ? currentEvents : pastEvents;
  const currentCount = currentEvents.length;
  const historyCount = pastEvents.length;

  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent side="right" className="w-full sm:max-w-md bg-[#12161E] border-l border-[#555555] p-0 overflow-y-auto [&>button]:hidden">
        <div className="flex flex-col h-full">
          {/* Header */}
          <SheetHeader className="p-6 border-b border-[#555555]">
            <div className="flex items-center justify-between">
              <SheetTitle className="text-white font-bold text-xl">Mis Favoritos</SheetTitle>
              <button
                onClick={() => onOpenChange(false)}
                className="w-8 h-8 rounded-full bg-[#2a2a2a] hover:bg-[#333333] flex items-center justify-center transition-colors"
                aria-label="Close"
              >
                <X className="w-5 h-5 text-white" />
              </button>
            </div>
            <p className="text-gray-400 text-sm mt-2">{savedEvents.length} eventos</p>
            
            {/* Tabs */}
            <div className="flex gap-2 mt-4">
              <button
                onClick={() => setActiveTab('current')}
                className={`flex-1 px-4 py-2 text-sm font-medium transition-colors rounded-lg ${
                  activeTab === 'current'
                    ? 'bg-[#E50000] text-white'
                    : 'bg-[#12161E] text-white hover:bg-[#333333]'
                }`}
              >
                Actuales ({currentCount})
              </button>
              <button
                onClick={() => setActiveTab('history')}
                className={`flex-1 px-4 py-2 text-sm font-medium transition-colors rounded-lg ${
                  activeTab === 'history'
                    ? 'bg-[#E50000] text-white'
                    : 'bg-[#12161E] text-white hover:bg-[#333333]'
                }`}
              >
                Historial ({historyCount})
              </button>
            </div>
          </SheetHeader>

          {/* Events List */}
          <div className="flex-1 overflow-y-auto">
            {displayEvents.length === 0 ? (
              <div className="flex items-center justify-center h-full text-gray-400 p-6">
                <p>No hay eventos {activeTab === 'current' ? 'actuales' : 'en el historial'}</p>
              </div>
            ) : (
              <div className="p-4 space-y-2">
                {displayEvents.map((event) => {
                  const attending = isAttending(event.id);
                  const saved = isSaved(event.id);
                  const borderColor = attending ? 'border-red-500' : saved ? 'border-yellow-500' : 'border-[#555555]';
                  
                  return (
                    <Link
                      key={event.id}
                      to={`/event/${event.id}`}
                      className={`block p-4 hover:bg-[#1a1f2e] transition-colors border-2 ${borderColor} rounded-lg bg-[#12161E] mb-2`}
                      onClick={() => {
                        if (activeTab === 'history') {
                          setSelectedEventForRating(event.id);
                        }
                      }}
                    >
                      <div className="flex gap-4">
                        {/* Event Image */}
                        <div className="w-24 h-24 rounded-lg overflow-hidden flex-shrink-0">
                          <img
                            src={event.image}
                            alt={event.title}
                            className="w-full h-full object-cover"
                          />
                        </div>

                        {/* Event Details */}
                        <div className="flex-1 min-w-0">
                          <div className="flex items-start justify-between gap-2">
                            <h4 className="text-white font-bold text-sm flex-1">{event.title}</h4>
                            <div className="flex items-center gap-2 flex-shrink-0">
                              {saved && !attending ? (
                                <div
                                  onClick={(e) => handleToggleSaved(e, event.id)}
                                  className="w-9 h-9 rounded-full bg-yellow-600/20 border border-yellow-600/40 flex items-center justify-center hover:bg-yellow-600/30 transition-colors cursor-pointer"
                                  aria-label="Toggle saved"
                                >
                                  <Bookmark className="w-4 h-4 text-yellow-500 fill-yellow-500" />
                                </div>
                              ) : (
                                <div
                                  onClick={(e) => handleRemove(e, event.id)}
                                  className="w-9 h-9 rounded-full bg-red-600/20 border border-red-600/40 flex items-center justify-center hover:bg-red-600/30 transition-colors cursor-pointer"
                                  aria-label="Toggle saved"
                                >
                                  <Calendar className="w-4 h-4 text-red-500 fill-red-500" />
                                </div>
                              )}
                            </div>
                          </div>

                          {/* Date & Time */}
                          <div className="flex items-center gap-1.5 text-gray-300 text-xs mb-1.5">
                            <Calendar className="w-3.5 h-3.5 text-white" />
                            <span>{event.date} • {event.time}</span>
                          </div>

                          {/* Location */}
                          <div className="flex items-start gap-1.5 mb-1.5">
                            <MapPin className="w-3.5 h-3.5 mt-0.5 flex-shrink-0 text-white" />
                            <div>
                              <p className="text-white text-xs font-medium">{event.venue}</p>
                              {/* <p className="text-gray-400 text-xs">{event.location}</p> */}
                            </div>
                          </div>

                          {/* Attendees */}
                          <div className="flex items-center gap-1.5 text-gray-300 text-xs mb-2">
                            <Users className="w-3.5 h-3.5 text-white" />
                            <span>
                              <span className="font-bold text-white">{event.attendees.toLocaleString()}</span>
                              <span className="text-gray-300"> personas</span>
                            </span>
                          </div>

                          {/* Price */}
                          {/* <p className="text-red-400 font-bold text-sm">{event.price} MXN</p> */}
                        </div>
                      </div>
                    </Link>
                  );
                })}
              </div>
            )}
          </div>

          {/* Rating Section (for past events) */}
          {activeTab === 'history' && pastEvents.length > 0 && (
            <div className="p-6 border-t border-[#555555] bg-[#12161E]">
              <p className="text-white text-sm mb-3">¿Fuiste a este evento?</p>
              <div className="flex gap-1 mb-4">
                {[1, 2, 3, 4, 5].map((star) => (
                  <button
                    key={star}
                    onClick={() => setRating(star)}
                    className="p-1"
                    aria-label={`Rate ${star} stars`}
                  >
                    <Star
                      className={`w-5 h-5 ${
                        star <= rating
                          ? 'text-yellow-500 fill-yellow-500'
                          : 'text-gray-400'
                      }`}
                    />
                  </button>
                ))}
              </div>
              <div className="flex gap-2">
                <button
                  onClick={() => {
                    if (selectedEventForRating) {
                      handleRate(selectedEventForRating);
                    }
                  }}
                  className="flex-1 py-2 px-4 bg-[#2a2a2a] hover:bg-[#333333] text-white text-sm font-medium rounded-lg transition-colors"
                >
                  Calificar
                </button>
                <button
                  onClick={() => {
                    setSelectedEventForRating(null);
                    setRating(0);
                  }}
                  className="flex-1 py-2 px-4 bg-[#2a2a2a] hover:bg-[#333333] text-white text-sm font-medium rounded-lg transition-colors"
                >
                  No asistí
                </button>
              </div>
            </div>
          )}
        </div>
      </SheetContent>
    </Sheet>
  );
};
