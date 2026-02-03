import React, { useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import {
    ArrowLeft,
    Calendar,
    Users,
    Star,
    Phone,
    Instagram,
    Check,
    MapPin,
    ChevronRight,
    MessageCircle,
    Image as ImageIcon,
    Send
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { allEvents, EventData } from '@/data/events';
import { useEventInteractions } from '@/hooks/useEventInteractions';

const OrganizerProfile: React.FC = () => {
    const navigate = useNavigate();
    const { id } = useParams<{ id: string }>();
    const [activeTab, setActiveTab] = useState<'upcoming' | 'past' | 'info'>('upcoming');
    const { isAttending } = useEventInteractions();

    // Mock organizer data - in a real app, this would come from an API
    const organizerData = {
        id: id || 'avx-events',
        name: 'AVX Events',
        location: 'CDMX',
        bannerImage: 'https://images.unsplash.com/photo-1470229722913-7c0e2dbbafd3?w=1200&h=400&fit=crop',
        profileImage: 'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?w=200&h=200&fit=crop',
        returnRate: 85,
        rating: 4.9,
        totalEvents: 6,
        phone: '+52 55 1234 5678',
        instagram: '@avxevents',
        verified: true,
    };

    // Filter events by organizer (in a real app, this would be based on organizer ID)
    const organizerEvents = allEvents.filter((event) => {
        // For now, we'll show all events as if they're from this organizer
        // In a real app, events would have an organizerId field
        return true;
    });

    // Separate upcoming and past events
    const now = new Date();
    const upcomingEvents = organizerEvents.filter((event) => {
        // Simple check - in a real app, parse the date properly
        return true; // For demo, show all as upcoming
    }).slice(0, 1);

    const pastEvents = organizerEvents.slice(1, 6);

    return (
        <div className="min-h-screen bg-gradient-to-br from-black via-gray-900 to-black pb-20">
            {/* Back Button */}
            <button
                type="button"
                onClick={() => navigate(-1)}
                className="fixed top-4 left-4 w-11 h-11 rounded-full backdrop-blur-xl bg-black/40 border border-white/20 flex items-center justify-center hover:bg-black/60 hover:scale-105 transition-all z-50 shadow-xl"
                aria-label="Back"
            >
                <ArrowLeft size={20} className="text-white" />
            </button>

            {/* Banner Image */}
            <div className="relative w-full h-64 md:h-80 overflow-hidden">
                <img
                    src={organizerData.bannerImage}
                    alt={organizerData.name}
                    className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
            </div>

            {/* Profile Section */}
            <div className="max-w-2xl mx-auto px-4 pb-20">
                {/* Profile Picture */}
                <div className="flex justify-center -mt-12 mb-3">
                    <div className="relative w-32 h-32 rounded-full border-4 border-black overflow-hidden bg-gradient-to-br from-blue-500 via-purple-500 to-pink-500">
                        <img
                            src={organizerData.profileImage}
                            alt={organizerData.name}
                            className="w-full h-full object-cover"
                        />
                    </div>
                </div>

                {/* Name & Status */}
                <div className="flex items-center justify-center gap-2">
                    <h1 className="text-2xl md:text-3xl font-bold text-white">{organizerData.name}</h1>
                    {organizerData.verified && (
                        <div className="w-6 h-6 rounded-full bg-[#E50000] flex items-center justify-center">
                            <Check size={14} className="text-white" />
                        </div>
                    )}
                </div>

                {/* Location */}
                <div className="flex items-center justify-center gap-1 mb-4">
                    <MapPin className="w-4 h-4 text-gray-400" />
                    <span className="text-sm text-gray-400">{organizerData.location}</span>
                </div>

                {/* Statistics Cards */}
                <div className="grid grid-cols-3 gap-4 mb-6">
                    {/* Retorno */}
                    <div className="backdrop-blur-xl bg-white/5 border border-white/10 rounded-xl p-3 text-center">
                        <div className="flex justify-center mb-2">
                            <div className="w-8 h-8 rounded bg-[#E50000] flex items-center justify-center">
                                <Users className="w-5 h-5 text-white" />
                            </div>
                        </div>
                        <p className="text-2xl font-bold text-white mb-1">{organizerData.returnRate}%</p>
                        <p className="text-xs text-white">Retorno</p>
                    </div>

                    {/* Rating */}
                    <div className="backdrop-blur-xl bg-white/5 border border-white/10 rounded-xl p-3 text-center">
                        <div className="flex justify-center mb-2">
                            <div className="w-8 h-8 rounded-lg bg-yellow-500/20 flex items-center justify-center ">
                                <Star className="w-6 h-6 text-yellow-500" />
                            </div>
                        </div>
                        <p className="text-2xl font-bold text-white mb-1">{organizerData.rating}</p>
                        <p className="text-xs text-white">Rating</p>
                    </div>

                    {/* Eventos */}
                    <div className="backdrop-blur-xl bg-white/5 border border-white/10 rounded-xl p-3 text-center">
                        <div className="flex justify-center mb-2">
                            <div className="w-8 h-8 rounded bg-blue-500 flex items-center justify-center">
                                <Calendar className="w-5 h-5 text-white" />
                            </div>
                        </div>
                        <p className="text-2xl font-bold text-white mb-1">{organizerData.totalEvents}</p>
                        <p className="text-xs text-white">Eventos</p>
                    </div>
                </div>

                {/* Contact Icons */}
                <div className="flex items-center justify-center gap-4 mb-6">
                    <button className="w-11 h-11 rounded-full bg-white/5 border border-white/10 flex items-center justify-center hover:bg-white/10 transition-all">
                        <Phone className="w-5 h-5 text-white" />
                    </button>
                    <button className="w-11 h-11 rounded-full bg-white/5 border border-white/10 flex items-center justify-center hover:bg-white/10 transition-all">
                        <Instagram className="w-5 h-5 text-white" />
                    </button>
                </div>

                {/* Navigation Tabs */}
                <div className="flex gap-2 mb-6">
                    <button
                        onClick={() => setActiveTab('upcoming')}
                        className={`flex-1 px-4 py-2 text-sm font-medium transition-colors rounded-lg ${
                            activeTab === 'upcoming'
                                ? 'bg-[#E50000] text-white'
                                : 'bg-[#12161E] text-white hover:bg-[#333333]'
                        }`}
                    >
                        Próximos ({upcomingEvents.length})
                    </button>
                    <button
                        onClick={() => setActiveTab('past')}
                        className={`flex-1 px-4 py-2 text-sm font-medium transition-colors rounded-lg ${
                            activeTab === 'past'
                                ? 'bg-[#E50000] text-white'
                                : 'bg-[#12161E] text-white hover:bg-[#333333]'
                        }`}
                    >
                        Pasados ({pastEvents.length})
                    </button>
                    <button
                        onClick={() => setActiveTab('info')}
                        className={`flex-1 px-4 py-2 text-sm font-medium transition-colors rounded-lg ${
                            activeTab === 'info'
                                ? 'bg-[#E50000] text-white'
                                : 'bg-[#12161E] text-white hover:bg-[#333333]'
                        }`}
                    >
                        Info
                    </button>
                </div>

                {/* Tab Content */}
                <div className="space-y-4">
                    {activeTab === 'upcoming' && (
                        <div className="space-y-4">
                            {upcomingEvents.map((event) => (
                                <Link
                                    key={event.id}
                                    to={`/event/${event.id}`}
                                    className="block bg-[#12161E] border border-[#555555] rounded-lg overflow-hidden hover:bg-[#333333] transition-colors cursor-pointer"
                                >
                                    <div className="flex gap-4 p-4">
                                        <div className="w-24 h-24 flex-shrink-0 rounded-lg overflow-hidden">
                                            <img
                                                src={event.image}
                                                alt={event.title}
                                                className="w-full h-full object-cover"
                                            />
                                        </div>
                                        <div className="flex-1 flex flex-col justify-center">
                                            <h3 className="text-white font-bold mb-2">{event.title}</h3>
                                            <div className="flex items-center gap-2 text-white text-sm mb-2">
                                                <Calendar className="w-4 h-4 text-white" />
                                                <span>{event.date}</span>
                                            </div>
                                            <div className="flex items-center gap-2 text-sm">
                                                <Users className="w-4 h-4 text-[#E50000]" />
                                                <span className="text-white">
                                                    <span className="font-bold text-white">{event.attendees.toLocaleString()}</span> <span className="text-gray-300">asisten</span>
                                                </span>
                                            </div>
                                        </div>
                                    </div>
                                </Link>
                            ))}
                        </div>
                    )}

                    {activeTab === 'past' && (
                        <div className="space-y-4">
                            {pastEvents.map((event, index) => {
                                // Mock ratings for past events
                                const ratings = [4.8, 4.5, 4.9, 4.7, 4.6];
                                const rating = ratings[index] || 4.5;
                                return (
                                    <Link
                                        key={event.id}
                                        to={`/event/${event.id}`}
                                        className="block bg-[#12161E] border border-[#555555] rounded-lg overflow-hidden hover:bg-[#333333] transition-colors cursor-pointer"
                                    >
                                        <div className="flex gap-4 p-4">
                                            <div className="w-24 h-24 flex-shrink-0 rounded-lg overflow-hidden">
                                                <img
                                                    src={event.image}
                                                    alt={event.title}
                                                    className="w-full h-full object-cover"
                                                />
                                            </div>
                                            <div className="flex-1 flex flex-col justify-center">
                                                <h3 className="text-white font-bold mb-2">{event.title}</h3>
                                                <div className="flex items-center gap-2 text-white text-sm mb-2">
                                                    <Calendar className="w-4 h-4 text-white" />
                                                    <span>{event.date}</span>
                                                </div>
                                                <div className="flex items-center gap-2 text-sm">
                                                    <Star className="w-4 h-4 text-yellow-500 fill-yellow-500" />
                                                    <span className="font-bold text-white">{rating}</span>
                                                    <span className="text-gray-500">•</span>
                                                    <span className="text-white">{event.attendees.toLocaleString()} asistentes</span>
                                                </div>
                                            </div>
                                        </div>
                                    </Link>
                                );
                            })}
                        </div>
                    )}

                    {activeTab === 'info' && (
                        <div className="space-y-4">
                            {/* Acerca de Section */}
                            <div className="bg-[#12161E] border border-[#555555] rounded-lg p-5">
                                <div className="flex items-center gap-3 mb-3">
                                    <MessageCircle className="w-5 h-5 text-[#E50000]" />
                                    <h3 className="text-[#E50000] font-bold text-sm">Acerca de</h3>
                                </div>
                                <p className="text-white text-sm leading-relaxed">
                                    Venue underground especializado en techno y house. Ambiente íntimo y exclusivo con capacidad limitada para garantizar la mejor experiencia.
                                </p>
                            </div>

                            {/* Ubicación Section */}
                            <div className="bg-[#12161E] border border-[#555555] rounded-lg p-5">
                                <div className="flex items-center gap-3 mb-3">
                                    <MapPin className="w-5 h-5 text-[#E50000]" />
                                    <h3 className="text-[#E50000] font-bold text-sm">Ubicación</h3>
                                </div>
                                <p className="text-white text-sm mb-4">
                                    Av. Insurgentes Sur 789, Roma Norte, CDMX
                                </p>
                                <button
                                    onClick={() => alert('Get directions')}
                                    className="w-full py-2.5 rounded-xl bg-red-600/20 hover:bg-red-600/30 border border-red-500/30 text-red-400 font-bold text-sm transition-all flex items-center justify-center gap-2"
                                >
                                    <Send className="w-4 h-4" />
                                    Obtener direcciones
                                </button>
                            </div>

                            {/* Galería Section */}
                            <div className="bg-[#12161E] border border-[#555555] rounded-lg p-5">
                                <div className="flex items-center gap-3 mb-4">
                                    <ImageIcon className="w-5 h-5 text-[#E50000]" />
                                    <h3 className="text-[#E50000] font-bold text-sm">Galería</h3>
                                </div>
                                <div className="grid grid-cols-2 gap-3">
                                    <div className="aspect-square rounded-lg overflow-hidden">
                                        <img
                                            src="https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?w=400&h=400&fit=crop"
                                            alt="Gallery 1"
                                            className="w-full h-full object-cover"
                                        />
                                    </div>
                                    <div className="aspect-square rounded-lg overflow-hidden">
                                        <img
                                            src="https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=400&h=400&fit=crop"
                                            alt="Gallery 2"
                                            className="w-full h-full object-cover"
                                        />
                                    </div>
                                </div>
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default OrganizerProfile;
