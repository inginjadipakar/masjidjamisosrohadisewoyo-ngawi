import { HomeFrame } from "./HomeFrame";
import type { NavTarget } from "./navigation";
import { ActivitiesSection } from "./sections/ActivitiesSection";
import { ClosingSection } from "./sections/ClosingSection";
import { GivingSection } from "./sections/GivingSection";
import { HeroSection } from "./sections/HeroSection";
import { InviteSection } from "./sections/InviteSection";
import { NewsSection } from "./sections/NewsSection";
import { PillarsSection } from "./sections/PillarsSection";
import { PrayerSection } from "./sections/PrayerSection";
import { StorySection } from "./sections/StorySection";
import { VerseSection } from "./sections/VerseSection";

const scrollToId = (id: string) => document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });

/**
 * Beranda: hero foto jamaah → waktu shalat dan lokasi → cerita → tiga pilar → kegiatan →
 * ajakan → ayat sedekah → ke mana donasi mengalir → berita → penutup.
 */
export function HomePage({ onNavigate }: { onNavigate: (t: NavTarget) => void }) {
  return (
    <HomeFrame>
      <HeroSection onExplore={() => scrollToId("story-section")} />
      <PrayerSection />
      <StorySection onShowPillars={() => scrollToId("pilar-section")} />
      <PillarsSection onNavigate={onNavigate} />
      <ActivitiesSection onNavigate={onNavigate} />
      <InviteSection />
      <VerseSection />
      <GivingSection onNavigate={onNavigate} />
      <NewsSection />
      <ClosingSection />
    </HomeFrame>
  );
}
