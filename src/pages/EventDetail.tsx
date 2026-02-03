import React, { useState, useId } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  Share2,
  Bookmark,
  Calendar,
  Clock,
  Music,
  MapPin,
  Navigation,
  ChevronRight,
  ChevronDown,
  ChevronUp,
  ChevronLeft,
  Info,
  Star,
  Check,
  Ticket,
  Wine,
  RotateCcw,
  Flag,
  Sparkles,
  Facebook,
  Twitter,
  MessageCircle,
  Instagram,
  Link as LinkIcon,
  Users
} from 'lucide-react';
import { useQuery } from '@tanstack/react-query';
import { allEvents, featuredEvents, EventData } from '@/data/events';
import { getEventMockData, getEventImages } from '@/data/mockData';
import type { Artist, Review } from '@/data/mockData';
import { useEventInteractions } from '@/hooks/useEventInteractions';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from "@/components/ui/dialog";

// --- Components ---

const Badge: React.FC<{ text: string; variant: 'promoted' | 'influencer' }> = ({ text, variant }) => (
  <span className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-[10px] font-bold uppercase tracking-wider ${variant === 'promoted'
    ? 'bg-accent text-accent-foreground'
    : 'bg-warning text-warning-foreground'
    }`}>
    {variant === 'promoted' && <Sparkles className="w-3 h-3" />}
    {variant === 'influencer' && <Star className="w-3 h-3" />}
    {text}
  </span>
);

const Tag: React.FC<{ text: string }> = ({ text }) => (
  <span className="text-[11px] text-white bg-white/5 px-2 py-1 rounded-md">
    #{text}
  </span>
);

const ArtistCard: React.FC<{ name: string }> = ({ name }) => (
  <button className="flex items-center gap-3 p-3 border border-[#6A28D7]/30 rounded-lg hover:bg-white/10 transition-colors text-left">
    <div className="w-8 h-8 rounded-full bg-[#6A28D7] flex items-center justify-center flex-shrink-0">
      <Music size={16} className="text-white" />
    </div>
    <span className="text-sm font-bold text-white">{name}</span>
  </button>
);

const ExpandableSection: React.FC<{
  title: string;
  icon: React.ReactNode;
  children?: React.ReactNode;
  defaultOpen?: boolean;
}> = ({ title, icon, children, defaultOpen = false }) => {
  const [isOpen, setIsOpen] = useState(defaultOpen);
  const contentId = useId();

  return (
    <div className="mb-3 overflow-hidden transition-all duration-300 bg-[#2a2a2a] border border-[#555555] rounded-lg">
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        aria-expanded={isOpen}
        aria-controls={contentId}
        className="flex items-center justify-between w-full p-4"
      >
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-lg bg-[#E50000] flex items-center justify-center flex-shrink-0">
            {icon}
          </div>
          <span className="text-sm font-bold text-white">{title}</span>
        </div>
        {isOpen ? (
          <ChevronUp size={20} className="text-gray-400" />
        ) : (
          <ChevronDown size={20} className="text-gray-400" />
        )}
      </button>
      {isOpen && children && (
        <div id={contentId} className="px-5 pb-5 opacity-100 translate-y-0 transition-all duration-300 ease-in-out">
          <div className="text-sm leading-relaxed">
            {children}
          </div>
        </div>
      )}
    </div>
  );
};

const EventDetail: React.FC = () => {
  const navigate = useNavigate();
  const { id } = useParams<{ id: string }>();
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [reportModalOpen, setReportModalOpen] = useState(false);
  const [reportReason, setReportReason] = useState('');
  const { isAttending, isSaved, toggleAttending, toggleSaved } = useEventInteractions();


  // Fetch event data from API or use data from the events file
  const {
    data: eventData,
    isLoading,
    error,
  } = useQuery({
    queryKey: ['event', id],
    queryFn: async () => {
      const event = [...featuredEvents, ...allEvents].find(event => event.id === id);
      if (event) {
        const mockData = getEventMockData(id);
        return {
          ...event,
          ...mockData
        };
      }

      try {
        const response = await fetch(`/api/events/${id}`);
        if (!response.ok) {
          throw new Error('Failed to fetch event from API');
        }
        const apiData = await response.json();
        const mockData = getEventMockData(id);
        return {
          ...apiData,
          tags: apiData.tags || mockData.tags,
          artists: apiData.artists || mockData.artists,
          reviews: apiData.reviews || mockData.reviews
        };
      } catch (err) {
        throw new Error('Event not found');
      }
    },
    enabled: !!id,
  });

  if (isLoading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto"></div>
          <p className="mt-4 text-muted-foreground">Loading event...</p>
        </div>
      </div>
    );
  }

  if (error || !eventData) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center max-w-md mx-auto px-4">
          <div className="text-destructive text-5xl mb-4">⚠️</div>
          <h2 className="text-xl font-bold mb-2">Event Not Found</h2>
          <p className="text-muted-foreground mb-4">The event you're looking for doesn't exist or is not available.</p>
          <button
            onClick={() => navigate(-1)}
            className="px-4 py-2 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition-colors"
          >
            Go Back
          </button>
        </div>
      </div>
    );
  }

  const eventImages = getEventImages(eventData.image || '');

  const handleShare = (platform: string) => {
    const url = window.location.href;
    const title = eventData.title || 'Event';

    switch (platform) {
      case 'facebook':
        window.open(`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}`, '_blank');
        break;
      case 'twitter':
        window.open(`https://twitter.com/intent/tweet?url=${encodeURIComponent(url)}&text=${encodeURIComponent(title)}`, '_blank');
        break;
      case 'whatsapp':
        window.open(`https://wa.me/?text=${encodeURIComponent(`${title} ${url}`)}`, '_blank');
        break;
      case 'instagram':
        // Instagram doesn't support direct sharing via URL, show message
        alert('Please copy the link and share it on Instagram');
        break;
      case 'copy':
        navigator.clipboard.writeText(url);
        alert('Link copied to clipboard!');
        break;
    }
  };

  const handleReport = () => {
    if (reportReason.trim()) {
      // Handle report submission
      alert('Thank you for your report. We will review it shortly.');
      setReportReason('');
      setReportModalOpen(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-black via-gray-900 to-black pb-20">
      <button
        type="button"
        onClick={() => navigate(-1)}
        className="fixed top-4 left-4 w-11 h-11 rounded-full backdrop-blur-xl bg-black/40 border border-white/20 flex items-center justify-center hover:bg-black/60 hover:scale-105 transition-all z-50 shadow-xl"
        aria-label="Back"
      >
        <ArrowLeft size={20} />
      </button>
      <div className="relative w-full max-w-5xl mx-auto px-4 pt-4 ">
        {/* Image Carousel */}
        <div className="relative aspect-video rounded-2xl overflow-hidden">
          {eventImages.map((img, index) => (
            <img
              key={index}
              src={img}
              alt={`${eventData.title} - Image ${index + 1}`}
              className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-500 ${index === currentImageIndex ? 'opacity-100' : 'opacity-0'
                }`}
            />
          ))}
          {/* Sticky Top Controls - Always visible at top */}
          <div className="absolute top-4 right-4 flex gap-2 z-20">
            <div className="container mx-auto px-4 lg:px-8 flex justify-between items-center max-w-4xl">

              <div className="flex gap-2">
                {/* Share Dropdown */}
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <button
                      type="button"
                      className="w-11 h-11 rounded-full backdrop-blur-xl bg-black/40 border border-white/20 flex items-center justify-center hover:bg-black/60 hover:scale-105 transition-all shadow-xl"
                      aria-label="Share event"
                    >
                      <Share2 size={18} />
                    </button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end" className="absolute top-2 right-0 backdrop-blur-xl bg-black/95 rounded-2xl p-2 border border-white/20 shadow-2xl min-w-[140px] z-30">
                    <DropdownMenuItem
                      onClick={() => handleShare('facebook')}
                      className="w-full text-left px-4 py-2.5 text-sm text-gray-300 hover:text-white hover:bg-[#310004] rounded-xl transition-all"
                    >
                      Facebook
                    </DropdownMenuItem>
                    <DropdownMenuItem
                      onClick={() => handleShare('twitter')}
                      className="w-full text-left px-4 py-2.5 text-sm text-gray-300 hover:text-white hover:bg-[#310004] rounded-xl transition-all"
                    >
                      Twitter
                    </DropdownMenuItem>
                    <DropdownMenuItem
                      onClick={() => handleShare('whatsapp')}
                      className="w-full text-left px-4 py-2.5 text-sm text-gray-300 hover:text-white hover:bg-[#310004] rounded-xl transition-all"
                    >
                      WhatsApp
                    </DropdownMenuItem>
                    <DropdownMenuItem
                      onClick={() => handleShare('instagram')}
                      className="w-full text-left px-4 py-2.5 text-sm text-gray-300 hover:text-white hover:bg-[#310004] rounded-xl transition-all"
                    >
                      Instagram
                    </DropdownMenuItem>
                    <DropdownMenuItem
                      onClick={() => handleShare('copy')}
                      className="w-full text-left px-4 py-2.5 text-sm text-gray-300 hover:text-white hover:bg-[#310004] rounded-xl transition-all"
                    >
                      Copy Link
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>

                {/* Save/Bookmark Button */}
                <button
                  type="button"
                  onClick={() => id && toggleSaved(id)}
                  className={`w-11 h-11 rounded-full backdrop-blur-xl bg-black/40 border border-white/20 flex items-center justify-center hover:bg-black/60 hover:scale-105 transition-all shadow-xl`}
                  aria-label="Save to favorites"
                >
                  <Bookmark size={18} className={id && isSaved(id) ? 'fill-warning' : ''} />
                </button>

                {/* Report/Flag Button */}
                <button
                  type="button"
                  onClick={() => setReportModalOpen(true)}
                  className="w-11 h-11 rounded-full backdrop-blur-xl bg-black/40 border border-white/20 flex items-center justify-center hover:bg-black/60 hover:scale-105 transition-all shadow-xl"
                  aria-label="Report event"
                >
                  <Flag size={18} />
                </button>
              </div>
            </div>
          </div>
        </div>


        {/* Carousel Navigation Arrows - Sides */}
        <button
          type="button"
          onClick={() => setCurrentImageIndex((prev) => (prev - 1 + eventImages.length) % eventImages.length)}
          className="absolute left-4 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-black/40 backdrop-blur-md text-white hover:bg-black/60 transition-colors z-10 flex items-center justify-center"
          aria-label="Previous image"
        >
          <ChevronLeft size={24} />
        </button>
        <button
          type="button"
          onClick={() => setCurrentImageIndex((prev) => (prev + 1) % eventImages.length)}
          className="absolute right-4 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-black/40 backdrop-blur-md text-white hover:bg-black/60 transition-colors z-10 flex items-center justify-center"
          aria-label="Next image"
        >
          <ChevronRight size={24} />
        </button>

        {/* Badges Overlay - Bottom Left */}
        <div className="absolute bottom-6 left-6 flex flex-col gap-2 z-10">
          {eventData.isPromoted && <Badge text="PROMOCIONADO" variant="promoted" />}
          {eventData.hasInfluencer && <Badge text="INFLUENCER" variant="influencer" />}
        </div>
      </div>


      {/* Spacer for fixed header */}
      <div className="h-5"></div>

      {/* Image Carousel Section */}


      {/* Main Content */}
      <main className="container mx-auto px-4 lg:px-8 py-6 lg:py-8 pb-32">
        {/* Event Information Card */}
        <div className=" backdrop-blur-xl bg-gradient-to-br from-white/10 to-white/5 border border-white/20 rounded-3xl p-6 mb-6 shadow-2xl">
          <div className="flex items-start justify-between gap-4">
            <div className="flex-1">
              <h1 className="text-3xl font-bold text-foreground mb-3">{eventData.title}</h1>
              <div className="flex flex-wrap gap-2 mb-4">
                {(eventData.tags || ['EDM', 'premium', 'masivo', 'festival']).map((tag, index) => (
                  <Tag key={index} text={tag} />
                ))}
              </div>
            </div>
            <div className="flex items-center gap-2 px-4 py-2 rounded-full bg-red-600/20 border border-red-500/50">
              <Users className="w-4 h-4 text-[#E5595D]" />
              <span className="text-sm font-bold text-white">
                {(eventData.attendees + (id && isAttending(id) ? 1 : 0)).toLocaleString()}
              </span>
              <span className="text-sm font-normal text-white">
                asistirán
              </span>
            </div>
          </div>
        </div>

        {/* Two Column Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Left Column */}
          <div className="lg:col-span-2 space-y-4">
            {/* Date & Time Cards */}
            <div className="grid grid-cols-2 gap-3">
              <div className="event-card backdrop-blur-xl bg-[#1C1322] border border-red-500/20 rounded-2xl p-4 shadow-lg">
                <div className="flex items-center gap-2 text-primary mb-2">
                  <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center"><Calendar size={18} /></div>
                  <span className="text-xs text-gray-400 font-medium">Fecha</span>
                </div>
                <span className="text-base font-semibold text-foreground">{eventData.date}</span>
              </div>
              <div className="event-card backdrop-blur-xl bg-[#1C1322] border border-red-500/20 rounded-2xl p-4 shadow-lg">
                <div className="flex items-center gap-2 text-primary mb-2">
                <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center"><Clock size={18} /></div>
                  <span className="text-xs text-gray-400 font-medium">Hora</span>
                </div>
                <span className="text-base font-semibold text-foreground">{eventData.time}</span>
              </div>
            </div>

            {/* Lineup Section */}
            <div className="p-5 bg-gradient-to-br from-[oklch(62.7% 0.265 303.9)] via-[#2a1f3d] to-[oklch(43.8% 0.218 303.724)] border border-[#6A28D7]/20 rounded-2xl">
              <div className="flex items-center gap-2 mb-4">
                <div className="w-8 h-8 rounded-lg bg-[#6A28D7] flex items-center justify-center">
                  <Music size={18} className="text-white" />
                </div>
                <h3 className="text-sm font-bold text-white">Lineup</h3>
              </div>
              <div className="grid grid-cols-2 gap-3">
                {(eventData.artists || getEventMockData(eventData.id).artists).map((artist) => (
                  <ArtistCard key={artist.name} name={artist.name} />
                ))}
              </div>
            </div>

            {/* Description Section */}
            <div className="p-5 bg-[#2a2a2a] border border-[#555555] rounded-2xl">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-10 h-10 rounded-lg bg-[#E50000] flex items-center justify-center flex-shrink-0">
                  <MessageCircle size={20} className="text-white" />
                </div>
                <h3 className="text-sm font-bold text-white">Descripción</h3>
              </div>
              <p className="text-sm text-white leading-relaxed">
                Prepárate para vivir una experiencia única en {eventData.title}. Los mejores DJs y un ambiente incomparable te esperan.
              </p>
            </div>

            {/* Bottle Menu (Expandable) */}
            <ExpandableSection
              title="Menú de Botellas"
              icon={<Wine className="text-white" size={20} />}
            >
             
            </ExpandableSection>
          </div>

          {/* Right Column */}
          <div className="space-y-4">
            {/* Entry Price Card */}
            <div className="bg-[#0F1A1A] border border-green-500/30 rounded-2xl p-5 shadow-lg flex items-center justify-between">
              <div className="flex-1">
                <p className="text-xs text-gray-400 mb-2">Precio de entrada</p>
                <p className="text-3xl font-bold text-white">{eventData.price}</p>
                <p className="text-xs text-green-400 font-bold mt-2">Venta online</p>
              </div>
              <div className="w-12 h-12 rounded-lg bg-[#0A4D2E] flex items-center justify-center flex-shrink-0">
                <Ticket size={24} className="text-[#00FF88]" />
              </div>
            </div>

            {/* Location Card */}
            <div className="event-card backdrop-blur-xl bg-gradient-to-br from-white/10 to-white/3 border border-white/20 rounded-2xl p-4 shadow-lg">
              <div className="flex items-start gap-3 mb-4">
                <div className="w-10 h-10 rounded-lg bg-[#451924] flex items-center justify-center flex-shrink-0">
                  <MapPin size={18} className="text-[#F56063]" />
                </div>
                <div className="flex-1">
                  <h3 className="text-sm font-bold text-white mb-1">{eventData.venue}</h3>
                  <p className="text-xs text-gray-400">{eventData.location}</p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => alert('Navigation functionality')}
                className="w-full flex items-center justify-center gap-2 py-3 bg-[#E50000] text-white rounded-lg font-bold text-sm hover:bg-[#E50000]/90 transition-colors"
              >
                <Navigation size={16} />
                Navegar
              </button>
            </div>

            {/* Organized by Card */}
            <button
              onClick={() => navigate('/organizer/avx-events')}
              className="w-full p-4 bg-[#2a2a2a] border border-[#555555] rounded-lg flex items-center justify-between hover:bg-[#333333] transition-colors"
            >
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-[#E50000] flex items-center justify-center flex-shrink-0">
                  <Music size={20} className="text-white" />
                </div>
                <div>
                  <p className="text-xs text-gray-400">Organizado por</p>
                  <p className="text-sm font-bold text-white">AVX Events</p>
                </div>
              </div>
              <ChevronRight size={18} className="text-gray-400" />
            </button>

            {/* Refund Policy (Expandable) */}
            <ExpandableSection
              title="Política de Reembolso"
              icon={<RotateCcw className="text-white" size={20} />}
              defaultOpen={true}
            >
              100% refund up to 7 days before the event. 50% refund up to 48 hours before. No refunds after 48 hours before the event.
            </ExpandableSection>
          </div>
        </div>
      </main>
      {/* Spacer for fixed header */}
      <div className="h-20"></div>

      {/* Sticky Bottom Action Buttons */}
      <div className="fixed bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-background via-background/98 to-transparent backdrop-blur-md z-50">
        <div className="container mx-auto max-w-4xl px-6 space-y-3">
          <button
            type="button"
            className="w-full py-4 rounded-2xl bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700 text-white font-bold transition-all shadow-xl shadow-green-900/50 hover:shadow-2xl hover:shadow-green-900/70 hover:scale-[1.02] flex items-center justify-center gap-2"
            onClick={() => alert('Buy tickets functionality')}
          >
            <Ticket size={20} className="text-white" />
            Comprar Tickets
          </button>

          <div className="grid grid-cols-2 gap-3">
            <button
              type="button"
              className={`flex items-center justify-center gap-2 py-4 hover:bg-red-700 font-bold rounded-2xl text-sm text-white active:scale-[0.98] transition-all ${
                id && isAttending(id)
                  ? 'bg-[#E50000]'
                  : 'bg-[#E50000]'
              }`}
              onClick={() => id && toggleAttending(id)}
            >
              {id && isAttending(id) && <Check size={18} />}
              Asistir
            </button>
            <button
              type="button"
              className={`flex items-center justify-center gap-2 py-4 font-bold rounded-2xl text-sm text-white active:scale-[0.98] transition-all ${
                id && isSaved(id)
                  ? 'bg-yellow-600 hover:bg-yellow-700'
                  : 'bg-gray-800 hover:bg-gray-700'
              }`}
              onClick={() => id && toggleSaved(id)}
            >
              <Bookmark size={18} className={id && isSaved(id) ? 'fill-white' : ''} />
              Guardar
            </button>
          </div>
        </div>
      </div>

      {/* Report Event Modal */}
      <Dialog open={reportModalOpen} onOpenChange={setReportModalOpen}>
        <DialogContent className="sm:max-w-[500px] bg-card border-border">
          <DialogHeader>
            <DialogTitle className="text-destructive">Report Event</DialogTitle>
            <DialogDescription>
              Please enter a reason for reporting this event:
            </DialogDescription>
          </DialogHeader>
          <div className="py-4">
            <textarea
              value={reportReason}
              onChange={(e) => setReportReason(e.target.value)}
              placeholder="Write your reason here..."
              className="w-full min-h-[150px] p-3 bg-background border border-border rounded-lg text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary resize-none"
            />
          </div>
          <DialogFooter>
            <button
              type="button"
              onClick={() => {
                setReportModalOpen(false);
                setReportReason('');
              }}
              className="px-4 py-2 bg-secondary text-foreground rounded-lg hover:bg-secondary/80 transition-colors"
            >
              Cancel
            </button>
            <button
              type="button"
              onClick={handleReport}
              disabled={!reportReason.trim()}
              className="px-4 py-2 bg-destructive text-destructive-foreground rounded-lg hover:bg-destructive/90 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Report
            </button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default EventDetail;
