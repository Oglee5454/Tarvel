import { MapPin, Clock, Calendar, Star } from "lucide-react";
import type { Attraction } from "@/data/attractions";

interface AttractionCardProps {
  attraction: Attraction;
  onClick: (attraction: Attraction) => void;
  rank?: number;
}

const budgetColors: Record<string, string> = {
  low: "bg-primary/10 text-primary",
  medium: "bg-accent/20 text-accent-foreground",
  high: "bg-nature-sunset/10 text-nature-sunset",
  "very-high": "bg-destructive/10 text-destructive",
};

const budgetText: Record<string, string> = {
  low: "ประหยัด",
  medium: "ปานกลาง",
  high: "สูง",
  "very-high": "สูงมาก",
};

const AttractionCard = ({ attraction, onClick, rank }: AttractionCardProps) => {
  return (
    <article
      onClick={() => onClick(attraction)}
      className="group cursor-pointer bg-card rounded-2xl overflow-hidden border border-border shadow-sm hover:shadow-nature transition-all duration-300 hover:-translate-y-1"
    >
      {/* Image */}
      <div className="relative h-52 overflow-hidden">
        <img
          src={attraction.imageUrl}
          alt={attraction.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-foreground/60 to-transparent" />

        {/* Rank badge */}
        {rank && (
          <div className="absolute top-3 left-3 w-9 h-9 bg-accent rounded-full flex items-center justify-center text-accent-foreground font-bold text-sm shadow-gold">
            #{rank}
          </div>
        )}

        {/* Budget badge */}
        <div className={`absolute top-3 right-3 px-3 py-1 rounded-full text-xs font-semibold ${budgetColors[attraction.budgetLevel]} backdrop-blur-sm`}>
          💰 {budgetText[attraction.budgetLevel]}
        </div>

        {/* Province */}
        <div className="absolute bottom-3 left-3 flex items-center gap-1 text-primary-foreground text-sm">
          <MapPin className="h-3.5 w-3.5" />
          <span className="font-medium">{attraction.province}</span>
        </div>

        {/* Popularity */}
        <div className="absolute bottom-3 right-3 flex items-center gap-1 text-primary-foreground text-sm">
          <Star className="h-3.5 w-3.5 fill-accent text-accent" />
          <span className="font-medium">{attraction.popularity}%</span>
        </div>
      </div>

      {/* Content */}
      <div className="p-5">
        <h3 className="text-lg font-bold text-foreground mb-2 group-hover:text-primary transition-colors">
          {attraction.name}
        </h3>
        <p className="text-sm text-muted-foreground line-clamp-2 mb-3">
          {attraction.description}
        </p>

        <div className="flex flex-wrap gap-2 text-xs text-muted-foreground">
          <span className="flex items-center gap-1 bg-muted px-2 py-1 rounded-lg">
            <Calendar className="h-3 w-3" />
            {attraction.bestMonths}
          </span>
          <span className="flex items-center gap-1 bg-muted px-2 py-1 rounded-lg">
            <Clock className="h-3 w-3" />
            {attraction.bestPeriod}
          </span>
        </div>
      </div>
    </article>
  );
};

export default AttractionCard;
