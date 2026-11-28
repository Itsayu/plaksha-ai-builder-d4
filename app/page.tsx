import { Hero } from "@/components/home/Hero";
import { TimerSection } from "@/components/home/TimerSection";
import { ThemeCards } from "@/components/home/ThemeCards";
import { Essentials } from "@/components/home/Essentials";
import { ScheduleTeaser } from "@/components/home/ScheduleTeaser";
import { GetInvolved } from "@/components/home/GetInvolved";
import { CtaBand } from "@/components/CtaBand";
import { Marquee } from "@/components/Marquee";
import { RevealText } from "@/components/RevealText";
import { event, themes } from "@/lib/event";

export default function Home() {
  return (
    <>
      <Hero />
      <TimerSection />

      <div className="relative z-10 -ml-[5%] w-[110%] -rotate-2 bg-ink py-4 text-paper">
        <Marquee items={[...themes.map((t) => t.short), "30 January 2027", "Plaksha University"]} />
      </div>

      <section className="page-wrap py-24 sm:py-32">
        <RevealText
          text={event.manifesto}
          accentClassName="text-field"
          className="max-w-5xl font-display text-[clamp(1.6rem,4.2vw,3.6rem)] font-semibold leading-[1.1] tracking-[-0.03em]"
        />
      </section>
      <ThemeCards />
      <ScheduleTeaser />
      <Essentials />
      <GetInvolved />
      <CtaBand />
    </>
  );
}
