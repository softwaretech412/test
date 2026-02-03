import { Calendar, MapPin, DollarSign, Users } from "lucide-react";
import { useState } from "react";
import type { FilterState } from "@/types";

interface FiltersDropdownProps {
  onApply: (filters: FilterState) => void;
}

export const FiltersDropdown = ({ onApply }: FiltersDropdownProps) => {
  const [fecha, setFecha] = useState("Todos");
  const [distancia, setDistancia] = useState("Todas");
  const [precio, setPrecio] = useState("Todos");
  const [minAsistentes, setMinAsistentes] = useState(0);

  const handleReset = () => {
    setFecha("Todos");
    setDistancia("Todas");
    setPrecio("Todos");
    setMinAsistentes(0);
    onApply({});
  };

  const handleApply = () => {
    onApply({ minAttendees: minAsistentes });
  };

  // Date options
  const dateOptions = ["Todos", "Hoy", "Semana", "Mes"];
  // Distance options
  const distanceOptions = ["Todas", "1km", "5km", "10km", "20km"];
  // Price options
  const priceOptions = ["Todos", "Gratis", "<$300", "$300-500", ">$500"];

  return (
    <div className="">
      {/* Header */}
      <div className="flex items-center justify-between p-4 border-b border-border">
        <h2 className="text-lg font-semibold text-foreground">Filtros</h2>
      </div>

      {/* Content */}
      <div className="p-4 space-y-5 max-h-[60vh] overflow-y-auto">
        {/* Fecha */}
        <div>
          <div className="flex items-center gap-2 mb-3">
            <Calendar className="w-4 h-4 text-primary" />
            <span className="text-sm font-medium text-foreground">Fecha</span>
          </div>
          <div className="grid grid-cols-2 gap-2">
            {dateOptions.map((option) => (
              <button
                key={option}
                onClick={() => setFecha(option)}
                className={`px-3 py-1.5 rounded-lg text-xs transition-colors ${
                  fecha === option
                    ? 'bg-primary text-primary-foreground'
                    : 'bg-secondary text-foreground hover:bg-secondary/80'
                }`}
              >
                {option}
              </button>
            ))}
          </div>
        </div>

        {/* Distancia */}
        <div>
          <div className="flex items-center gap-2 mb-3">
            <MapPin className="w-4 h-4 text-primary" />
            <span className="text-sm font-medium text-foreground">Distancia</span>
          </div>
          <div className="grid grid-cols-2 gap-2">
            {distanceOptions.map((option) => (
              <button
                key={option}
                onClick={() => setDistancia(option)}
                className={`px-3 py-1.5 rounded-lg text-xs transition-colors ${
                  distancia === option
                    ? 'bg-primary text-primary-foreground'
                    : 'bg-secondary text-foreground hover:bg-secondary/80'
                }`}
              >
                {option}
              </button>
            ))}
          </div>
        </div>

        {/* Precio */}
        <div>
          <div className="flex items-center gap-2 mb-3">
            <DollarSign className="w-4 h-4 text-primary" />
            <span className="text-sm font-medium text-foreground">Precio</span>
          </div>
          <div className="grid grid-cols-2 gap-2">
            {priceOptions.map((option) => (
              <button
                key={option}
                onClick={() => setPrecio(option)}
                className={`px-3 py-1.5 rounded-lg text-xs transition-colors ${
                  precio === option
                    ? 'bg-primary text-primary-foreground'
                    : 'bg-secondary text-foreground hover:bg-secondary/80'
                }`}
              >
                {option}
              </button>
            ))}
          </div>
        </div>

        {/* Min. Asistentes */}
        <div>
          <div className="flex items-center gap-2 mb-3">
            <Users className="w-4 h-4 text-primary" />
            <span className="text-sm font-medium text-foreground">Min. Asistentes: {minAsistentes}</span>
          </div>
          <div className="px-1">
            <input
              type="range"
              min="0"
              max="6000"
              value={minAsistentes}
              onChange={(e) => setMinAsistentes(Number(e.target.value))}
              className="w-full h-2 bg-secondary rounded-full appearance-none cursor-pointer accent-primary [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:w-4 [&::-webkit-slider-thumb]:h-4 [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-primary [&::-webkit-slider-thumb]:cursor-pointer"
            />
          </div>
        </div>
      </div>

      {/* Footer */}
      <div className="flex items-center gap-3 p-4 border-t border-border">
        <button
          onClick={handleReset}
          className="flex-1 px-4 py-2.5 bg-secondary text-foreground rounded-lg font-medium hover:bg-secondary/80 transition-colors"
        >
          Resetear
        </button>
        <button
          onClick={handleApply}
          className="flex-1 px-4 py-2.5 bg-primary text-primary-foreground rounded-lg font-medium hover:bg-primary/90 transition-colors"
        >
          Aplicar
        </button>
      </div>
    </div>
  );
};