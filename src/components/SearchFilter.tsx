import { Search, SlidersHorizontal, MapPin, X } from "lucide-react";
import { useState } from "react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import {
  type BudgetLevel,
  type Season,
  budgetLabels,
  seasonLabels,
  provinces,
} from "@/data/attractions";

interface SearchFilterProps {
  searchQuery: string;
  onSearchChange: (query: string) => void;
  selectedProvince: string;
  onProvinceChange: (province: string) => void;
  selectedBudget: BudgetLevel | "";
  onBudgetChange: (budget: BudgetLevel | "") => void;
  selectedSeason: Season | "";
  onSeasonChange: (season: Season | "") => void;
}

const SearchFilter = ({
  searchQuery,
  onSearchChange,
  selectedProvince,
  onProvinceChange,
  selectedBudget,
  onBudgetChange,
  selectedSeason,
  onSeasonChange,
}: SearchFilterProps) => {
  const [showFilters, setShowFilters] = useState(false);

  const hasActiveFilters = selectedProvince || selectedBudget || selectedSeason;

  const clearAll = () => {
    onSearchChange("");
    onProvinceChange("");
    onBudgetChange("");
    onSeasonChange("");
  };

  return (
    <section id="search" className="py-8 md:py-12">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          {/* Search bar */}
          <div className="relative mb-4">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
            <Input
              type="text"
              placeholder="ค้นหาสถานที่ท่องเที่ยว จังหวัด หรือคำสำคัญ..."
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              className="pl-12 pr-4 py-6 text-base rounded-2xl border-2 border-border bg-card shadow-nature focus:border-primary"
            />
          </div>

          {/* Filter toggle */}
          <div className="flex items-center justify-between mb-4">
            <Button
              variant="outline"
              onClick={() => setShowFilters(!showFilters)}
              className="gap-2 rounded-xl"
            >
              <SlidersHorizontal className="h-4 w-4" />
              ตัวกรอง
            </Button>
            {hasActiveFilters && (
              <Button variant="ghost" onClick={clearAll} className="gap-1 text-muted-foreground">
                <X className="h-4 w-4" />
                ล้างตัวกรอง
              </Button>
            )}
          </div>

          {/* Filters */}
          {showFilters && (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 p-6 bg-card rounded-2xl border shadow-nature animate-in fade-in slide-in-from-top-2 duration-300">
              {/* Province */}
              <div>
                <label className="block text-sm font-semibold mb-2 text-foreground">
                  <MapPin className="inline h-4 w-4 mr-1" />
                  จังหวัด
                </label>
                <select
                  value={selectedProvince}
                  onChange={(e) => onProvinceChange(e.target.value)}
                  className="w-full p-2.5 rounded-xl border-2 border-border bg-background text-foreground text-sm focus:border-primary focus:outline-none"
                >
                  <option value="">ทุกจังหวัด</option>
                  {provinces.map((p) => (
                    <option key={p} value={p}>{p}</option>
                  ))}
                </select>
              </div>

              {/* Budget */}
              <div>
                <label className="block text-sm font-semibold mb-2 text-foreground">
                  💰 งบประมาณ
                </label>
                <select
                  value={selectedBudget}
                  onChange={(e) => onBudgetChange(e.target.value as BudgetLevel | "")}
                  className="w-full p-2.5 rounded-xl border-2 border-border bg-background text-foreground text-sm focus:border-primary focus:outline-none"
                >
                  <option value="">ทุกงบประมาณ</option>
                  {(Object.entries(budgetLabels) as [BudgetLevel, string][]).map(([key, label]) => (
                    <option key={key} value={key}>{label}</option>
                  ))}
                </select>
              </div>

              {/* Season */}
              <div>
                <label className="block text-sm font-semibold mb-2 text-foreground">
                  🌤️ ฤดูกาล
                </label>
                <select
                  value={selectedSeason}
                  onChange={(e) => onSeasonChange(e.target.value as Season | "")}
                  className="w-full p-2.5 rounded-xl border-2 border-border bg-background text-foreground text-sm focus:border-primary focus:outline-none"
                >
                  <option value="">ทุกฤดูกาล</option>
                  {(Object.entries(seasonLabels) as [Season, string][]).map(([key, label]) => (
                    <option key={key} value={key}>{label}</option>
                  ))}
                </select>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

export default SearchFilter;
