import React, { useState } from 'react';
import { X, Heart, Tag } from 'lucide-react';
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
} from '@/components/ui/sheet';

interface Notification {
  id: string;
  type: 'event' | 'friend' | 'discount' | 'nearby';
  title: string;
  description: string;
  timestamp: string;
  image?: string;
  icon?: React.ReactNode;
  unread: boolean;
}

const mockNotifications: Notification[] = [
  {
    id: '1',
    type: 'event',
    title: 'Evento próximo',
    description: 'Techno Temple es mañana a las 10:30 PM',
    timestamp: 'Hace 2h',
    image: 'https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?w=100&h=100&fit=crop',
    unread: true,
  },
  {
    id: '2',
    type: 'friend',
    title: 'Nuevo amigo asistirá',
    description: 'Carlos también va a Ultra Festival',
    timestamp: 'Hace 5h',
    icon: <Heart className="w-5 h-5 text-pink-500 fill-pink-500" />,
    unread: true,
  },
  {
    id: '3',
    type: 'discount',
    title: '20% de descuento',
    description: 'Código: TECHNO20 para tu próximo evento',
    timestamp: 'Hace 1 día',
    icon: <Tag className="w-5 h-5 text-green-500 fill-green-500" />,
    unread: false,
  },
  {
    id: '4',
    type: 'nearby',
    title: 'Nuevo evento cerca',
    description: 'Bass Drop este viernes en tu zona',
    timestamp: 'Hace 2 días',
    image: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=100&h=100&fit=crop',
    unread: false,
  },
];

interface NotificationsPanelProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export const NotificationsPanel: React.FC<NotificationsPanelProps> = ({ open, onOpenChange }) => {
  const [notifications, setNotifications] = useState(mockNotifications);
  const unreadCount = notifications.filter(n => n.unread).length;

  const handleMarkAllAsRead = () => {
    setNotifications(notifications.map(n => ({ ...n, unread: false })));
  };


  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent side="right" className="w-full sm:max-w-md bg-[#12161E] border-l border-[#555555] p-0 overflow-y-auto [&>button]:hidden">
        <div className="flex flex-col h-full">
          {/* Header */}
          <SheetHeader className="p-6 border-b border-[#555555]">
            <div className="flex items-center justify-between">
              <SheetTitle className="text-white font-bold text-xl">Notificaciones</SheetTitle>
              <button
                onClick={() => onOpenChange(false)}
                className="w-8 h-8 rounded-full bg-[#2a2a2a] hover:bg-[#333333] flex items-center justify-center transition-colors"
                aria-label="Close"
              >
                <X className="w-5 h-5 text-white" />
              </button>
            </div>
            <div className="flex flex-col gap-2 mt-2">
              <p className="text-gray-400 text-sm">{unreadCount} sin leer</p>
              {unreadCount > 0 && (
                <div className="pt-4 border-t border-white/10">
                  <button
                    onClick={handleMarkAllAsRead}
                    className="text-sm text-red-400 hover:text-red-300 font-medium"
                  >
                    Marcar todas como leídas
                  </button>
                </div>
              )}
            </div>
          </SheetHeader>

          {/* Notifications List */}
          <div className="flex-1 overflow-y-auto">
            {notifications.length === 0 ? (
              <div className="flex items-center justify-center h-full text-gray-400">
                <p>No hay notificaciones</p>
              </div>
            ) : (
              <div className="divide-y divide-[#555555]">
                {notifications.map((notification) => (
                  <div
                    key={notification.id}
                    className={`p-4 hover:bg-[#1a1f2e] transition-colors ${notification.unread ? 'bg-[#12161E]' : 'bg-[#12161E]'
                      }`}
                  >
                    <div className="flex gap-4">
                      {/* Image or Icon */}
                      <div className="flex-shrink-0">
                        {notification.image ? (
                          <div className="w-12 h-12 rounded-lg overflow-hidden">
                            <img
                              src={notification.image}
                              alt={notification.title}
                              className="w-full h-full object-cover"
                            />
                          </div>
                        ) : (
                          <div className="w-12 h-12 rounded-full bg-[#2a2a2a] flex items-center justify-center">
                            {notification.type === 'friend' ? (
                              <div className="w-10 h-10 rounded-full bg-pink-500/20 flex items-center justify-center">
                                <Heart className="w-5 h-5 text-pink-500 fill-pink-500" />
                              </div>
                            ) : notification.type === 'discount' ? (
                              <div className="w-10 h-10 rounded-full bg-green-500/20 flex items-center justify-center">
                                <Tag className="w-5 h-5 text-green-500 fill-green-500" />
                              </div>
                            ) : (
                              notification.icon
                            )}
                          </div>
                        )}
                      </div>

                      {/* Content */}
                      <div className="flex-1 min-w-0">
                        <div className="flex items-start justify-between gap-2 mb-1">
                          <h4 className="text-white font-bold text-sm flex-1">{notification.title}</h4>
                          {notification.unread && (
                            <div className="w-2 h-2 rounded-full bg-[#E50000] flex-shrink-0" />
                          )}
                        </div>
                        <p className="text-white text-sm mb-1">{notification.description}</p>
                        <p className="text-gray-400 text-xs">{notification.timestamp}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </SheetContent>
    </Sheet>
  );
};
