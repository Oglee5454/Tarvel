import { X, MapPin, Clock, Calendar, Star, DollarSign, Bed, Lightbulb, CheckCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import type { Attraction } from "@/data/attractions";
import { seasonLabels } from "@/data/attractions";

interface AttractionModalProps {
  attraction: Attraction | null;
  onClose: () => void;
}

const budgetBadge: Record<string, string> = {
  low: "ประหยัด",
  medium: "ปานกลาง",
  high: "สูง",
  "very-high": "สูงมาก",
};

const AttractionModal = ({ attraction, onClose }: AttractionModalProps) => {
  if (!attraction) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4" onClick={onClose}>
      {/* Backdrop */}
      <div className="absolute inset-0 bg-foreground/50 backdrop-blur-sm" />

      {/* Modal */}
      <div
        className="relative bg-background rounded-3xl max-w-3xl w-full max-h-[90vh] overflow-y-auto shadow-2xl animate-in fade-in zoom-in-95 duration-300"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close button */}
        <Button
          variant="ghost"
          size="icon"
          onClick={onClose}
          className="absolute top-4 right-4 z-10 rounded-full bg-background/80 backdrop-blur-sm hover:bg-background"
        >
          <X className="h-5 w-5" />
        </Button>

        {/* Hero image */}
        <div className="relative h-64 md:h-80">
          <img
            src={attraction.imageUrl}
            alt={attraction.name}
            className="w-full h-full object-cover rounded-t-3xl"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent" />
          <div className="absolute bottom-6 left-6 right-6">
            <div className="flex items-center gap-2 text-primary-foreground mb-2">
              <MapPin className="h-4 w-4" />
              <span className="text-sm font-medium">{attraction.province}</span>
              <span className="mx-2">•</span>
              <Star className="h-4 w-4 fill-accent text-accent" />
              <span className="text-sm font-medium">ความนิยม {attraction.popularity}%</span>
            </div>
            <h2 className="text-2xl md:text-3xl font-bold text-primary-foreground drop-shadow-lg">
              {attraction.name}
            </h2>
          </div>
        </div>

        <div className="p-6 md:p-8 space-y-6">
          {/* Quick info */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            <InfoBadge icon={<Calendar className="h-4 w-4" />} label="เดือนที่แนะนำ" value={attraction.bestMonths} />
            <InfoBadge icon={<Clock className="h-4 w-4" />} label="เวลาที่เหมาะ" value={attraction.bestPeriod} />
            <InfoBadge icon={<DollarSign className="h-4 w-4" />} label="งบประมาณ" value={budgetBadge[attraction.budgetLevel]} />
            <InfoBadge
              icon={<span className="text-sm">🌤️</span>}
              label="ฤดูกาล"
              value={attraction.seasons.map((s) => seasonLabels[s].split(" ")[0]).join(", ")}
            />
          </div>

          {/* Description */}
          <div>
            <h3 className="text-lg font-bold text-foreground mb-2">รายละเอียด</h3>
            <p className="text-muted-foreground leading-relaxed">{attraction.detailedDescription}</p>
          </div>

          {/* Budget estimate */}
          <div className="bg-accent/10 rounded-2xl p-4">
            <h3 className="text-base font-bold text-foreground mb-1">💰 ประมาณค่าใช้จ่าย</h3>
            <p className="text-muted-foreground">{attraction.budgetEstimate}</p>
          </div>

          {/* Best time detail */}
          <div className="bg-primary/5 rounded-2xl p-4">
            <h3 className="text-base font-bold text-foreground mb-1">⏰ ช่วงเวลาที่เหมาะสม</h3>
            <p className="text-muted-foreground">{attraction.bestTime}</p>
          </div>

          {/* Highlights */}
          <div>
            <h3 className="text-lg font-bold text-foreground mb-3">✨ ไฮไลท์</h3>
            <div className="flex flex-wrap gap-2">
              {attraction.highlights.map((h) => (
                <span key={h} className="flex items-center gap-1 bg-primary/10 text-primary px-3 py-1.5 rounded-full text-sm font-medium">
                  <CheckCircle className="h-3.5 w-3.5" />
                  {h}
                </span>
              ))}
            </div>
          </div>

          {/* Accommodations */}
          <div>
            <h3 className="text-lg font-bold text-foreground mb-3">
              <Bed className="inline h-5 w-5 mr-1" />
              ที่พักแนะนำ
            </h3>
            <div className="space-y-2">
              {attraction.accommodations.map((acc) => (
                <div key={acc.name} className="flex items-center justify-between p-3 bg-muted rounded-xl">
                  <div>
                    <p className="font-medium text-foreground text-sm">{acc.name}</p>
                    <p className="text-xs text-muted-foreground">{acc.type}</p>
                  </div>
                  <span className="text-sm font-semibold text-primary">{acc.priceRange}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Tips */}
          <div>
            <h3 className="text-lg font-bold text-foreground mb-3">
              <Lightbulb className="inline h-5 w-5 mr-1" />
              เคล็ดลับ
            </h3>
            <ul className="space-y-2">
              {attraction.tips.map((tip) => (
                <li key={tip} className="flex items-start gap-2 text-sm text-muted-foreground">
                  <span className="text-accent mt-0.5">•</span>
                  {tip}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

const InfoBadge = ({ icon, label, value }: { icon: React.ReactNode; label: string; value: string }) => (
  <div className="bg-muted rounded-xl p-3 text-center">
    <div className="flex justify-center mb-1 text-primary">{icon}</div>
    <p className="text-[10px] text-muted-foreground uppercase tracking-wide">{label}</p>
    <p className="text-xs font-semibold text-foreground mt-0.5">{value}</p>
  </div>
);

export default AttractionModal;
