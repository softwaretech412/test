import { LucideIcon } from "lucide-react";

interface CategoryCardProps {
  icon: LucideIcon;
  name: string;
  count: number;
  color: string;
}

export const CategoryCard = ({ icon: Icon, name, count, color }: CategoryCardProps) => {
  return (
    <div className="group cursor-pointer">
      <div className="bg-card rounded-2xl p-6 event-card-shadow transition-all duration-300 hover:event-card-hover-shadow hover:-translate-y-1 text-center">
        <div
          className="w-14 h-14 rounded-xl flex items-center justify-center mx-auto mb-4 transition-transform duration-300 group-hover:scale-110"
          style={{ backgroundColor: `${color}20` }}
        >
          <Icon className="w-7 h-7" style={{ color }} />
        </div>
        <h3 className="font-semibold text-foreground mb-1">{name}</h3>
        <p className="text-sm text-muted-foreground">{count} eventos</p>
      </div>
    </div>
  );
};
