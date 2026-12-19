import { Monogram } from "@/components/wedding/monogram";
import { GeometricField } from "@/components/wedding/ornament";
import { Reveal } from "@/components/wedding/reveal";
import { wedding } from "@/lib/wedding";

export function Closing() {
  return (
    <footer data-nav-theme="dark" className="relative overflow-hidden bg-forest text-ivory">
      <GeometricField className="text-gold/20" />
      <div className="relative mx-auto flex max-w-4xl flex-col items-center px-5 py-28 text-center sm:px-8 sm:py-36">
        <Reveal>
          <Monogram light />
        </Reveal>
        <Reveal delay={0.06}>
          <p className="mt-10 text-[0.68rem] uppercase tracking-[0.32em] text-gold">
            {wedding.closing.blessing}
          </p>
          <p className="mt-8 font-display text-[clamp(2.6rem,6vw,5rem)] italic leading-[0.95] tracking-[-0.03em]">
            {wedding.closing.line}
          </p>
        </Reveal>
        <Reveal delay={0.1}>
          <p className="mt-12 font-display text-[clamp(1.8rem,3vw,2.6rem)] tracking-[-0.02em]">
            {wedding.bride.full}
            <span className="mx-3 text-gold italic">&</span>
            {wedding.groom.full}
          </p>
          <p className="mt-5 text-[0.72rem] uppercase tracking-[0.28em] text-ivory/75">
            {wedding.date.display}
            <span className="px-3 text-gold">·</span>
            {wedding.venue.city}
          </p>
          <p className="mt-8 font-display text-3xl italic text-gold">{wedding.hashtag}</p>
        </Reveal>
      </div>
      <div className="no-print relative border-t border-ivory/15">
        <div className="mx-auto flex max-w-[1380px] flex-col items-start justify-between gap-4 px-5 py-6 text-[0.66rem] uppercase tracking-[0.26em] text-ivory/60 sm:flex-row sm:items-center sm:px-8 lg:px-14">
          <p>An invitation · {wedding.celebration}</p>
          <nav aria-label="Footer" className="flex flex-wrap items-center gap-x-5 gap-y-2">
            {wedding.navigation.map((item) => (
              <a key={item.href} href={item.href} className="hover:text-gold">
                {item.label}
              </a>
            ))}
            <a href="#home" className="text-gold hover:text-ivory">
              Back to top ↑
            </a>
          </nav>
        </div>
      </div>
    </footer>
  );
}
