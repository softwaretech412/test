import { MapPin, Users, Share2, Bookmark, Sparkles, Star } from "lucide-react";
import { Link } from "react-router-dom";
import type { EventData } from "@/data/events";
import { useEventInteractions } from "@/hooks/useEventInteractions";

interface EventCardProps extends EventData {
  // Allow override from parent if needed
  isAttending?: boolean;
  isSaved?: boolean;
}

export const EventCard = ({
  id,
  title,
  date,
  time,
  location,
  venue,
  image,
  attendees,
  price,
  isFree,
  isPromoted,
  hasInfluencer,
  isAttending: propIsAttending,
  isSaved: propIsSaved,
}: EventCardProps) => {
  const { isAttending: hookIsAttending, isSaved: hookIsSaved, toggleSaved, version } = useEventInteractions();
  
  // Use prop values if provided, otherwise use hook values
  // Version is used to ensure component re-renders when interactions change in other components
  const isAttending = propIsAttending ?? hookIsAttending(id);
  const isSaved = propIsSaved ?? hookIsSaved(id);
  
  // Reference version to ensure re-render when state syncs across components
  void version;

  // Determine border color based on event state
  // Red border = user clicked "Attend" button on event detail page
  // Yellow border = user clicked "Save" button on event detail page
  // No colored border = default state (didn't click anything)
  const getBorderClass = () => {
    if (hookIsAttending(id)) {
      return 'border-2 border-[#E50000]'; // Red border when "Attend" button is clicked
    }
    if (hookIsSaved(id)) {
      return 'border-2 border-yellow-500'; // Yellow border when "Save" button is clicked
    }
    return 'border border-[#555555]'; // Default grey border when neither is clicked
  };

  // Determine price badge color
  const getPriceBadgeClass = () => {
    if (isFree) {
      return 'bg-[#00B000] text-white'; // Green for free events (GRATIS)
    }
    return 'bg-[#E50000] text-white'; // Red for paid events
  };

  const handleSave = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    toggleSaved(id);
  };

  const handleShare = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    // Share functionality
  };

  return (
    <Link to={`/event/${id}`} className="group block cursor-pointer">
      <div className={` rounded-2xl overflow-hidden backdrop-blur-md transition-all duration-300 bg-white/5 hover:bg-white/10 ${getBorderClass()} transition-all group`} style={{ height: '340px', display: 'flex', flexDirection: 'column' }}>
        {/* Image Container */}
        <div className="relative h-[160px] overflow-hidden flex-shrink-0">
          <img
            src={image}
            alt={title}
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
          
          {/* Top Overlay Elements */}
          <div className="absolute top-[12px] left-[12px] right-[12px] flex items-start justify-between">
            {/* Badges Column */}
            <div className="flex flex-col gap-2">
              {isPromoted && (
                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 bg-accent text-accent-foreground text-[10px] font-bold rounded-full uppercase">
                  PROMOTED
                </span>
              )}
              {hasInfluencer && (
                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 bg-warning text-warning-foreground text-[10px] font-bold rounded-full uppercase">
                  <Star className="w-2.5 h-2.5" />
                  WITH INFLUENCER
                </span>
              )}
            </div>
            
            {/* Actions Column */}
            <div className="flex items-center gap-2">
              <span className={`${getPriceBadgeClass()} font-bold py-1.5 px-3 rounded-md text-xs uppercase`}>
                {isFree ? 'GRATIS' : price}
              </span>
              <button 
                className="w-10 h-10 rounded-full backdrop-blur-md border border-white/20 flex items-center justify-center hover:border-white/40 transition-all"
                onClick={handleShare}
                aria-label="Share event"
              >
                <Share2 className="w-4 h-4 text-white" />
              </button>
              <button 
                className={`w-10 h-10 rounded-full backdrop-blur-md border border-white/20 flex items-center justify-center hover:border-white/40 transition-all`}
                onClick={handleSave}
                aria-label={hookIsSaved(id) ? "Remove from favorites" : "Save to favorites"}
              >
                <Bookmark className={`w-4 h-4 text-white ${hookIsSaved(id) ? 'fill-yellow-500 text-yellow-500' : ''}`} />
              </button>
            </div>
          </div>
          
        </div>

        {/* Content */}
        <div className="p-4 space-y-0 flex-1" style={{ display: 'flex', flexDirection: 'column' }}>
          <div className="flex-grow">
            <h3 className="font-bold text-white text-lg mb-1.5">
              {title}
            </h3>
            
            <div className="text-sm mb-2.5 font-medium">
              <span className="text-[#FF6B35]">{date}</span>
              <span className="text-[#AAAAAA] ml-1">• {time}</span>
            </div>
            
            <div className="flex items-start gap-2 text-white text-sm">
              <MapPin className="w-3.5 h-3.5 mt-0.5 flex-shrink-0 text-white" />
              <div>
                <p className="text-white font-medium text-sm">{venue}</p>
                <p className="text-[#AAAAAA] text-xs">{location}</p>
              </div>
            </div>
          </div>
          
          <div>
            <div className="h-px bg-[#333333] my-2.5" />
            <div className="flex items-center gap-2 text-white text-sm font-medium">
              <Users className="w-3.5 h-3.5 text-white" />
              <span>
                <span className="font-bold">{(attendees + (hookIsAttending(id) ? 1 : 0)).toLocaleString()}</span> 
                <span className="text-[#AAAAAA]"> asistirán</span>
              </span>
            </div>
          </div>
        </div>
      </div>
    </Link>
  );
};