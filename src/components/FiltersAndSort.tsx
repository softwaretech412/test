import { SlidersHorizontal, ArrowUpDown, DollarSign, X } from "lucide-react";
import { useState } from "react";
import type { SortOption, FilterState } from "@/types";

interface FiltersAndSortProps {
  onApply?: (filters: FilterState & { sortBy?: SortOption; priceRange?: string }) => void;
  onClose?: () => void;
  className?: string;
}

export const FiltersAndSort = ({ onApply, onClose, className }: FiltersAndSortProps) => {
  const [sortBy, setSortBy] = useState<SortOption>('date');
  const [priceRange, setPriceRange] = useState<string>('all');

  const handleReset = () => {
    setSortBy('date');
    setPriceRange('all');
    if (onApply) {
      onApply({ sortBy: 'date', priceRange: 'all' });
    }
  };

  const handleApply = () => {
    if (onApply) {
      onApply({ sortBy, priceRange });
    }
  };

  const sortOptions: { value: SortOption; label: string }[] = [
    { value: 'date', label: 'Fecha' },
    { value: 'popularity', label: 'Popularidad' },
    { value: 'price', label: 'Precio' },
  ];

  const priceOptions: { value: string; label: string; icon: string }[] = [
    { value: 'all', label: 'Todos los precios', icon: '∞' },
    { value: 'free', label: 'Solo gratis', icon: '0' },
    { value: '0-500', label: '$0 - $500', icon: '$' },
    { value: '500-1k', label: '$500 - $1K', icon: '$$' },
    { value: '1k+', label: '$1K+', icon: '$$$' },
  ];

  return (
    <div className={`bg-black ${className || ''}`}>
      {/* Header */}
      <div className="flex items-center justify-between p-4 border-b border-[#333333]">
        <div className="flex items-center gap-2">
          <SlidersHorizontal className="w-5 h-5 text-red-400" />
          <h2 className="text-lg font-bold text-white">Filtros y Ordenar</h2>
        </div>
        {onClose && (
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-lg bg-[#333333] hover:bg-[#404040] flex items-center justify-center transition-all"
            aria-label="Close"
          >
            <X className="w-5 h-5 text-white" />
          </button>
        )}
      </div>

      {/* Content */}
      <div className="p-4 space-y-6">
        {/* ORDENAR POR Section */}
        <div>
          <div className="flex items-center gap-2 mb-3">
            <ArrowUpDown className="w-4 h-4 text-red-400" />
            <label className="text-xs font-semibold text-white uppercase tracking-wide">
              ORDENAR POR
            </label>
          </div>
          <div className="grid grid-cols-3 gap-2">
            {sortOptions.map((option) => (
              <button
                key={option.value}
                onClick={() => setSortBy(option.value)}
                className={`px-3 py-2 rounded-lg text-xs font-medium transition-all ${
                  sortBy === option.value
                    ? 'bg-[#FF0000] text-white'
                    : 'bg-white/5 text-gray-300 hover:bg-white/10 hover:text-white'
                }`}
              >
                {option.label}
              </button>
            ))}
          </div>
        </div>

        {/* RANGO DE PRECIO Section */}
        <div>
          <div className="flex items-center gap-2 mb-3">
            <DollarSign className="w-4 h-4 text-red-400" />
            <label className="text-xs font-semibold text-white uppercase tracking-wide">
              RANGO DE PRECIO
            </label>
          </div>
          <div className="grid grid-cols-2 gap-2">
            {priceOptions.map((option) => (
              <button
                key={option.value}
                onClick={() => setPriceRange(option.value)}
                className={`flex flex-col items-center justify-center px-3 py-3 rounded-lg transition-all ${
                  priceRange === option.value
                    ? 'bg-[#FF0000] text-white'
                    : 'bg-white/5 text-gray-300 hover:bg-white/10 hover:text-white'
                }`}
              >
                <span className="text-lg mb-1">{option.icon}</span>
                <span>{option.label}</span>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Footer - Action Buttons */}
      <div className="flex items-center gap-3 p-4 border-t border-[#333333]">
        <button
          onClick={handleReset}
          className="flex-1 px-4 py-2.5 bg-white/5 hover:bg-white/10 text-white text-sm font-medium rounded-lg transition-all"
        >
          Resetear
        </button>
        <button
          onClick={handleApply}
          className="flex-1 px-4 py-2.5 bg-[#FF0000] text-white rounded-lg font-medium hover:bg-[#FF0000]/90 transition-colors"
        >
          Aplicar
        </button>
      </div>
    </div>
  );
};
