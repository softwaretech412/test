import { Link } from "react-router-dom";
import { Menu, X, Heart, Globe, Bell } from "lucide-react";
import { useState, useRef, useEffect } from "react";
import type { FilterType, FilterCategories } from "@/types";
import { NotificationsPanel } from "./NotificationsPanel";
import { FavoritesPanel } from "./FavoritesPanel";

interface HeaderProps {
  onMapToggle?: () => void;
  showMap?: boolean;
  activeFilter?: FilterType;
  onFilterChange?: (filter: FilterType) => void;
}

export const Header: React.FC<HeaderProps> = ({ onMapToggle, showMap, activeFilter = 'all', onFilterChange }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [accountMenuOpen, setAccountMenuOpen] = useState(false);
  const [notificationsOpen, setNotificationsOpen] = useState(false);
  const [favoritesOpen, setFavoritesOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  // Close menu when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setAccountMenuOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // Filter categories for the header
  const filterCategories: FilterCategories[] = [
    { label: "Todos", value: "all" },
    { label: "Bajo Mundo", value: "underground" },
    { label: "Club", value: "nightclub" },
    { label: "Electrónica", value: "electronic" },
  ];

  return (
    <header className="sticky top-0 z-50 bg-background/80 backdrop-blur-xl border-b border-border">
      <div className="mx-auto px-8 lg:px-32 py-4">
        {/* Main Header Row */}
        <div className="flex items-start justify-between">
          {/* Left Section: Logo + Filters */}
          <div className="flex flex-col gap-3">
            {/* Logo - AVX in red button */}
            <Link to="/" className="flex items-center">
              <div className="w-12 h-12 bg-gradient-to-br from-red-600 to-red-900 rounded-lg flex items-center justify-center shadow-lg shadow-red-900/50">
                <span className="text-white font-bold text-xl">AVX</span>
              </div>
            </Link>

            {/* Filter Categories - Below Logo */}
            <div className="hidden md:flex items-center gap-2 flex-wrap">
              {filterCategories.map((cat) => (
                <button
                  key={cat.label}
                  onClick={() => onFilterChange?.(cat.value)}
                  className={`px-5 py-2 rounded-full text-sm font-medium transition-colors ${
                    activeFilter === cat.value
                      ? "px-6 py-2.5 rounded-full font-medium text-sm whitespace-nowrap transition-all bg-red-600 text-white shadow-lg shadow-red-900/50"
                      : "px-6 py-2.5 rounded-full font-medium text-sm whitespace-nowrap transition-all bg-white/5 backdrop-blur-sm text-gray-300 hover:bg-white/10 border border-white/10"
                  }`}
                >
                  {cat.label}
                </button>
              ))}
            </div>
          </div>

          {/* Right Side: Navigation + Icons */}
          <div className="hidden md:flex items-center gap-2">
            <button 
              onClick={() => onMapToggle && onMapToggle()}
              className={`${!showMap ? "bg-[#E50000] text-white" : "bg-[#333333] text-white"} rounded-md px-5 py-2 font-medium text-sm transition-colors`}
            >
              Eventos
            </button>
            <button 
              onClick={() => setNotificationsOpen(true)}
              className="relative p-2.5 text-white hover:bg-[#333333] border border-[#555555] rounded-md transition-colors" 
              aria-label="Notifications"
            >
              <Bell className="w-5 h-5" />
              <span className="absolute -top-1 -right-1 w-5 h-5 bg-[#E50000] rounded-full flex items-center justify-center text-[10px] text-white font-bold">
                3
              </span>
            </button>
            <button 
              onClick={() => setFavoritesOpen(true)}
              className="p-2.5 text-white hover:bg-[#333333] border border-[#555555] rounded-md transition-colors" 
              aria-label="Favorites"
            >
              <Heart className="w-5 h-5" />
            </button>
            
            {/* Hamburger Menu with Dropdown */}
            <div className="relative" ref={menuRef}>
              <button 
                className="p-2.5 text-white hover:bg-[#333333] border border-[#555555] rounded-md transition-colors"
                onClick={() => setAccountMenuOpen(!accountMenuOpen)}
                aria-label="Account menu"
                aria-expanded={accountMenuOpen}
              >
                <Menu className="w-5 h-5" />
              </button>
              
              {accountMenuOpen && (
                <div className="absolute right-0 top-full mt-2 w-44 bg-card border border-border rounded-lg shadow-xl overflow-hidden z-50">
                  <div className="py-1">
                    <p className="px-4 py-2 text-sm text-muted-foreground font-medium">Cuenta</p>
                    <div className="h-px bg-border mx-2 mb-1" />
                    <button className="flex items-center gap-3 px-4 py-2.5 text-sm text-foreground hover:bg-secondary transition-colors w-full text-left">
                      <Globe className="w-4 h-4" />
                      English
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden p-2 text-muted-foreground hover:text-foreground"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle menu"
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden py-4 mt-4 border-t border-border">
            <div className="flex flex-wrap gap-2 mb-4">
              {filterCategories.map((cat) => (
                <button
                  key={cat.label}
                  onClick={() => {
                    onFilterChange?.(cat.value);
                    setMobileMenuOpen(false);
                  }}
                  className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                    activeFilter === cat.value
                      ? "bg-[#E50000] text-white shadow-lg shadow-red-600/20"
                      : "bg-[#333333] text-[#AAAAAA] border border-[#555555] hover:bg-[#404040]"
                  }`}
                >
                  {cat.label}
                </button>
              ))}
            </div>
            <div className="flex items-center gap-4 pt-4 border-t border-border">
              <button 
                onClick={() => {
                  onMapToggle && onMapToggle();
                  setMobileMenuOpen(false);
                }}
                className={`${!showMap ? "bg-[#E50000] text-white" : "bg-[#333333] text-white"} rounded-md px-4 py-2 font-medium text-sm`}
              >
                Eventos
              </button>
              <button 
                onClick={() => setNotificationsOpen(true)}
                className="relative p-2 text-white hover:bg-[#333333] border border-[#555555] rounded-md transition-colors" 
                aria-label="Notifications"
              >
                <Bell className="w-5 h-5" />
                <span className="absolute -top-1 -right-1 w-5 h-5 bg-[#E50000] rounded-full flex items-center justify-center text-[10px] text-white font-bold">
                  3
                </span>
              </button>
              <button 
                onClick={() => setFavoritesOpen(true)}
                className="p-2 text-white hover:bg-[#333333] border border-[#555555] rounded-md transition-colors" 
                aria-label="Favorites"
              >
                <Heart className="w-5 h-5" />
              </button>
            </div>
            <div className="pt-4 mt-4 border-t border-border space-y-1">
              <p className="px-2 py-2 text-sm text-muted-foreground font-medium">Cuenta</p>
              <button className="flex items-center gap-3 px-2 py-2.5 text-sm text-foreground hover:bg-secondary rounded-lg transition-colors w-full text-left">
                <Globe className="w-4 h-4" />
                Español
              </button>
            </div>
          </div>
        )}
      </div>
      
      {/* Notifications Panel */}
      <NotificationsPanel open={notificationsOpen} onOpenChange={setNotificationsOpen} />
      
      {/* Favorites Panel */}
      <FavoritesPanel open={favoritesOpen} onOpenChange={setFavoritesOpen} />
    </header>
  );
};