import { useState, useMemo } from "react";
import Hero from "@/components/Hero";
import SearchFilter from "@/components/SearchFilter";
import AttractionCard from "@/components/AttractionCard";
import AttractionModal from "@/components/AttractionModal";
import {
  type Attraction,
  type BudgetLevel,
  type Season,
  attractions,
  getPopularAttractions,
  provinces,
} from "@/data/attractions";
import { MapPin, TrendingUp, Mountain } from "lucide-react";

const Index = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedProvince, setSelectedProvince] = useState("");
  const [selectedBudget, setSelectedBudget] = useState<BudgetLevel | "">("");
  const [selectedSeason, setSelectedSeason] = useState<Season | "">("");
  const [selectedAttraction, setSelectedAttraction] = useState<Attraction | null>(null);

  const filteredAttractions = useMemo(() => {
    let result = [...attractions];
    if (searchQuery) {
      const q = searchQuery.toLowerCase();
      result = result.filter(
        (a) =>
          a.name.toLowerCase().includes(q) ||
          a.province.toLowerCase().includes(q) ||
          a.description.toLowerCase().includes(q)
      );
    }
    if (selectedProvince) result = result.filter((a) => a.province === selectedProvince);
    if (selectedBudget) result = result.filter((a) => a.budgetLevel === selectedBudget);
    if (selectedSeason) result = result.filter((a) => a.seasons.includes(selectedSeason));
    return result.sort((a, b) => b.popularity - a.popularity);
  }, [searchQuery, selectedProvince, selectedBudget, selectedSeason]);

  const topAttractions = useMemo(() => getPopularAttractions(5), []);
  const isFiltering = searchQuery || selectedProvince || selectedBudget || selectedSeason;

  const coveredProvinces = useMemo(() => {
    const set = new Set(attractions.map((a) => a.province));
    return provinces.filter((p) => set.has(p));
  }, []);

  return (
    <div className="min-h-screen bg-background">
      <Hero />

      <SearchFilter
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        selectedProvince={selectedProvince}
        onProvinceChange={setSelectedProvince}
        selectedBudget={selectedBudget}
        onBudgetChange={setSelectedBudget}
        selectedSeason={selectedSeason}
        onSeasonChange={setSelectedSeason}
      />

      <main className="container mx-auto px-4 pb-16">
        {/* Showing filtered results or default sections */}
        {isFiltering ? (
          <section>
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold text-foreground">
                ผลการค้นหา
                <span className="text-muted-foreground font-normal text-lg ml-2">
                  ({filteredAttractions.length} สถานที่)
                </span>
              </h2>
            </div>
            {filteredAttractions.length === 0 ? (
              <div className="text-center py-20">
                <Mountain className="h-16 w-16 text-muted-foreground/30 mx-auto mb-4" />
                <p className="text-lg text-muted-foreground">ไม่พบสถานที่ที่ตรงกับเงื่อนไข</p>
                <p className="text-sm text-muted-foreground/70">ลองปรับตัวกรองหรือค้นหาใหม่</p>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredAttractions.map((a, i) => (
                  <AttractionCard key={a.id} attraction={a} onClick={setSelectedAttraction} rank={i + 1} />
                ))}
              </div>
            )}
          </section>
        ) : (
          <>
            {/* Top 5 Popular */}
            <section className="mb-16">
              <div className="flex items-center gap-3 mb-8">
                <div className="p-2 bg-accent/20 rounded-xl">
                  <TrendingUp className="h-6 w-6 text-accent" />
                </div>
                <div>
                  <h2 className="text-2xl font-bold text-foreground">สถานที่ยอดนิยม</h2>
                  <p className="text-sm text-muted-foreground">อันดับสถานที่ท่องเที่ยวที่ได้รับความนิยมสูงสุด</p>
                </div>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {topAttractions.map((a, i) => (
                  <AttractionCard key={a.id} attraction={a} onClick={setSelectedAttraction} rank={i + 1} />
                ))}
              </div>
            </section>

            {/* By Province */}
            <section>
              <div className="flex items-center gap-3 mb-8">
                <div className="p-2 bg-primary/10 rounded-xl">
                  <MapPin className="h-6 w-6 text-primary" />
                </div>
                <div>
                  <h2 className="text-2xl font-bold text-foreground">เรียกดูตามจังหวัด</h2>
                  <p className="text-sm text-muted-foreground">ครอบคลุมทั้ง 17 จังหวัดภาคเหนือ</p>
                </div>
              </div>

              {/* Province pills */}
              <div className="flex flex-wrap gap-2 mb-8">
                {coveredProvinces.map((p) => (
                  <button
                    key={p}
                    onClick={() => {
                      setSelectedProvince(p);
                      document.getElementById("search")?.scrollIntoView({ behavior: "smooth" });
                    }}
                    className="px-4 py-2 bg-card border border-border rounded-full text-sm font-medium text-foreground hover:bg-primary hover:text-primary-foreground hover:border-primary transition-colors"
                  >
                    {p}
                  </button>
                ))}
              </div>

              {/* All attractions */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {attractions
                  .sort((a, b) => b.popularity - a.popularity)
                  .map((a) => (
                    <AttractionCard key={a.id} attraction={a} onClick={setSelectedAttraction} />
                  ))}
              </div>
            </section>
          </>
        )}
      </main>

      {/* Footer */}
      <footer className="bg-nature-deep text-primary-foreground py-12">
        <div className="container mx-auto px-4 text-center">
          <h3 className="text-xl font-bold mb-2">เสน่ห์ธรรมชาติภาคเหนือ</h3>
          <p className="text-nature-sand/70 text-sm max-w-lg mx-auto">
            แหล่งรวบรวมข้อมูลสถานที่ท่องเที่ยวเชิงธรรมชาติภาคเหนือของประเทศไทย ครบทั้ง 17 จังหวัด
            พร้อมข้อมูลครบถ้วนเพื่อการวางแผนท่องเที่ยวที่สมบูรณ์แบบ
          </p>
          <p className="text-nature-sand/40 text-xs mt-6">© 2026 เสน่ห์ธรรมชาติภาคเหนือ</p>
        </div>
      </footer>

      {/* Modal */}
      <AttractionModal attraction={selectedAttraction} onClose={() => setSelectedAttraction(null)} />
    </div>
  );
};

export default Index;
