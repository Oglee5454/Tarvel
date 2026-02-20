import heroImage from "@/assets/hero-northern.jpg";
import { ChevronDown } from "lucide-react";

const Hero = () => {
  const scrollToSearch = () => {
    document.getElementById("search")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="relative h-screen min-h-[600px] flex items-center justify-center overflow-hidden">
      {/* Background image */}
      <img
        src={heroImage}
        alt="ธรรมชาติภาคเหนือ"
        className="absolute inset-0 w-full h-full object-cover"
      />

      {/* Overlay */}
      <div className="absolute inset-0 bg-gradient-hero" />

      {/* Content */}
      <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
        <p className="text-nature-sand/80 text-sm md:text-base tracking-[0.3em] uppercase mb-4 font-light">
          สำรวจ • ค้นพบ • หลงรัก
        </p>
        <h1 className="text-4xl md:text-6xl lg:text-7xl font-extrabold text-primary-foreground mb-4 leading-tight">
          เสน่ห์ธรรมชาติ
          <br />
          <span className="text-accent">ภาคเหนือ</span>
        </h1>
        <p className="text-lg md:text-xl text-nature-sand/90 max-w-2xl mx-auto mb-8 leading-relaxed font-light">
          รวบรวมสถานที่ท่องเที่ยวเชิงธรรมชาติครบทั้ง 17 จังหวัดภาคเหนือ
          <br className="hidden md:block" />
          พร้อมข้อมูลครบถ้วน งบประมาณ ที่พัก และเคล็ดลับการเดินทาง
        </p>

        <button
          onClick={scrollToSearch}
          className="inline-flex items-center gap-2 bg-accent hover:bg-accent/90 text-accent-foreground px-8 py-4 rounded-full font-semibold text-lg transition-all duration-300 shadow-gold hover:shadow-lg hover:-translate-y-0.5"
        >
          เริ่มค้นหาสถานที่
        </button>
      </div>

      {/* Scroll indicator */}
      <button
        onClick={scrollToSearch}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 text-primary-foreground/60 animate-bounce"
      >
        <ChevronDown className="h-8 w-8" />
      </button>
    </section>
  );
};

export default Hero;
