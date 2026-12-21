import { HomeFrame } from "./HomeFrame";
import type { NavTarget } from "./navigation";
import { ActivitiesSection } from "./sections/ActivitiesSection";
import { ClosingSection } from "./sections/ClosingSection";
import { GivingSection } from "./sections/GivingSection";
import { HeroSection } from "./sections/HeroSection";
import { InviteSection } from "./sections/InviteSection";
import { NewsSection } from "./sections/NewsSection";
import { PillarsSection } from "./sections/PillarsSection";
import { StorySection } from "./sections/StorySection";

const scrollToId = (id: string) => document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });

/**
 * Beranda "Kayu jati masjid": serambi (hero) → cerita → tiga pilar → kegiatan →
 * ajakan → ke mana donasi mengalir → berita → penutup.
 */
export function HomePage({ onNavigate }: { onNavigate: (t: NavTarget) => void }) {
  return (
    <HomeFrame>
      {/* Ruang setinggi navbar tetap (64px + inlay 3px di HP, 84px + 3px di desktop) */}
      <div className="h-[67px] lg:h-[87px]" aria-hidden />
      <HeroSection onExplore={() => scrollToId("story-section")} />
      <StorySection onShowPillars={() => scrollToId("pilar-section")} />
      <PillarsSection onNavigate={onNavigate} />
      <ActivitiesSection onNavigate={onNavigate} />
      <InviteSection />
      <GivingSection onNavigate={onNavigate} />
      <NewsSection />
      <ClosingSection />
    </HomeFrame>
  );
}
