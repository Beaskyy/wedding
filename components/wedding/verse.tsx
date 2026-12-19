import { Eyebrow, GeometricField } from "@/components/wedding/ornament";
import { Reveal } from "@/components/wedding/reveal";
import { wedding } from "@/lib/wedding";

export function Verse() {
  return (
    <section data-nav-theme="dark" className="relative overflow-hidden bg-forest py-28 text-ivory sm:py-36 lg:py-44">
      <GeometricField className="text-gold/30" />
      <div className="relative mx-auto max-w-4xl px-5 text-center sm:px-8">
        <Reveal>
          <Eyebrow light>From the Qur’an</Eyebrow>
        </Reveal>
        <Reveal delay={0.08}>
          <p
            lang="ar"
            dir="rtl"
            className="mx-auto mt-12 max-w-3xl font-arabic text-[clamp(1.45rem,4.5vw,2.85rem)] leading-[2.05] text-ivory"
          >
            {wedding.verse.arabic}
          </p>
        </Reveal>
        <span className="mx-auto mt-12 block h-px w-16 bg-gold" aria-hidden="true" />
        <Reveal delay={0.12}>
          <p className="mx-auto mt-10 max-w-2xl font-display text-[clamp(1.45rem,2.5vw,2.15rem)] italic leading-relaxed text-ivory/90">
            {wedding.verse.english}
          </p>
          <p className="mt-8 text-[0.68rem] uppercase tracking-[0.32em] text-gold">
            {wedding.verse.surah}
            <span className="px-3">·</span>
            {wedding.verse.ayah}
          </p>
        </Reveal>
      </div>
    </section>
  );
}
