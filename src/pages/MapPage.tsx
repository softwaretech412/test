import React, { useState } from 'react';
import { ArrowLeft, Star, Navigation, Car } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { mockMapMarkers } from '@/data/mockData';
import type { EventMarker } from '@/data/mockData';

const MapPage: React.FC = () => {
  const [selectedMarker, setSelectedMarker] = useState<number | null>(null);
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-[#070809] text-white">
      {/* Top Section with Back Button */}
      <div className="p-4 flex items-center">
        <button 
          type="button"
          aria-label="Back"
          onClick={() => navigate(-1)}
          className="p-2 rounded-full bg-black/40 backdrop-blur-md"
        >
          <ArrowLeft size={20} />
        </button>
        
        <div className="text-center flex-1">
          <h1 className="text-xl font-bold">Event Map</h1>
          <p className="text-sm text-gray-400">{mockMapMarkers.length} {mockMapMarkers.length === 1 ? 'location' : 'locations'}</p>
        </div>
      </div>

      {/* Map Container */}
      <div className="relative w-full h-[70vh]">
        {/* Map Image/SVG Background */}
        <div className="absolute inset-0 bg-gray-900/50 rounded-t-3xl">
          {/* Simplified map representation */}
          <svg viewBox="0 0 100 100" className="w-full h-full">
            {/* Roads */}
            <path d="M10 20 Q30 15 50 20 T90 25" stroke="#444" strokeWidth="0.5" fill="none" />
            <path d="M15 40 Q40 35 65 40 T85 45" stroke="#444" strokeWidth="0.5" fill="none" />
            <path d="M20 60 Q45 55 70 60 T90 65" stroke="#444" strokeWidth="0.5" fill="none" />
            <path d="M25 80 Q50 75 75 80 T95 85" stroke="#444" strokeWidth="0.5" fill="none" />
            
            {/* Parks/Green spaces */}
            <ellipse cx="30" cy="30" rx="8" ry="6" fill="#2a4d2f" opacity="0.6" />
            <rect x="70" y="15" width="15" height="10" fill="#2a4d2f" opacity="0.6" />
            
            {/* Buildings */}
            <rect x="10" y="10" width="5" height="8" fill="#555" />
            <rect x="18" y="8" width="6" height="10" fill="#555" />
            <rect x="26" y="12" width="4" height="6" fill="#555" />
            <rect x="35" y="14" width="7" height="4" fill="#555" />
            <rect x="45" y="9" width="5" height="9" fill="#555" />
            <rect x="55" y="11" width="6" height="7" fill="#555" />
            <rect x="65" y="13" width="4" height="5" fill="#555" />
            <rect x="75" y="10" width="7" height="8" fill="#555" />
            <rect x="85" y="12" width="5" height="6" fill="#555" />
          </svg>
        </div>

        {/* Markers */}
        {mockMapMarkers.map((marker) => (
          <div
            key={marker.id}
            className={`absolute group cursor-pointer transition-all duration-300 hover:z-50 ${
              selectedMarker === marker.id ? 'z-40 scale-110' : 'z-30'
            }`}
            style={{ left: `${marker.x}%`, top: `${marker.y}%`, transform: 'translate(-50%, -50%)' }}
            onClick={() => setSelectedMarker(marker.id === selectedMarker ? null : marker.id)}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                setSelectedMarker(marker.id === selectedMarker ? null : marker.id);
              }
            }}
            aria-label={`${marker.title} at ${marker.venue}`}
          >
            <div className={`w-12 h-12 rounded-full border-2 ${marker.borderColor} bg-black/80 backdrop-blur-sm flex items-center justify-center p-1`}>
              <img
                src={marker.image}
                alt=""
                loading="lazy"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover rounded-full"
              />
            </div>
            
            {/* Popup tooltip when marker is selected */}
            {selectedMarker === marker.id && (
              <div className="absolute bottom-full left-1/2 transform -translate-x-1/2 -translate-y-2 bg-gray-900/90 backdrop-blur-md rounded-lg p-3 w-64 mb-2 shadow-lg z-50">
                <div className="flex items-start gap-3">
                  <img 
                    src={marker.image} 
                    alt="" 
                    className="w-16 h-16 rounded-lg object-cover flex-shrink-0" 
                  />
                  <div className="flex-1 min-w-0">
                    <h3 className="font-bold truncate">{marker.title}</h3>
                    <p className="text-sm text-gray-300 truncate">{marker.venue}</p>
                    <div className="flex items-center gap-1 mt-1">
                      <div className="flex gap-0.5">
                        {[...Array(5)].map((_, i) => (
                          <Star 
                            key={i} 
                            className={i < 4 ? "fill-yellow-500 text-yellow-500" : "text-gray-600"} 
                            size={12} 
                          />
                        ))}
                      </div>
                      <span className="text-xs text-gray-400 ml-1">(4.2)</span>
                    </div>
                    <p className="text-xs text-gray-400 mt-1">{marker.attendees} asistentes</p>
                  </div>
                </div>
                <div className="flex gap-2 mt-3">
                  <button 
                    type="button"
                    className="flex-1 flex items-center justify-center gap-1.5 py-1.5 bg-primary text-primary-foreground rounded-lg text-xs"
                    onClick={(e) => {
                      e.stopPropagation();
                      alert('Navigation functionality');
                    }}
                  >
                    <Navigation size={12} />
                    Navegar
                  </button>
                  <button 
                    type="button"
                    className="flex-1 flex items-center justify-center gap-1.5 py-1.5 bg-secondary text-foreground rounded-lg text-xs"
                    onClick={(e) => {
                      e.stopPropagation();
                      alert('Uber functionality');
                    }}
                  >
                    <Car size={12} />
                    Uber
                  </button>
                </div>
              </div>
            )}
          </div>
        ))}

        {/* Gradient overlay */}
        <div className="absolute inset-0 pointer-events-none z-[15] bg-gradient-to-t from-[#070809] via-transparent to-transparent opacity-40" />
      </div>

      {/* Bottom Actions */}
      <div className="p-4 flex gap-3">
        <button 
          className="flex-1 flex items-center justify-center gap-2 py-[18px] bg-green-500 text-black font-black rounded-[20px] text-base shadow-[0_8px_30px_rgb(34,197,94,0.3)] active:scale-[0.98] transition-all"
          type="button"
          onClick={() => alert('Ver Lista de Eventos functionality')}
        >
          Ver Lista de Eventos
        </button>
        <button 
          className="p-4 bg-secondary rounded-xl"
          type="button"
          onClick={() => alert('Navigation functionality')}
        >
          <Navigation className="w-5 h-5" />
        </button>
      </div>
    </div>
  );
};

export default MapPage;