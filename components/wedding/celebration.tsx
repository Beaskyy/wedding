import { CalendarActions } from "@/components/wedding/calendar-actions";
import { ImagePlaceholder } from "@/components/wedding/image-placeholder";
import { Eyebrow } from "@/components/wedding/ornament";
import { Reveal } from "@/components/wedding/reveal";
import { wedding } from "@/lib/wedding";

export function Celebration() {
  return (
    <section id="celebration" data-nav-theme="light" className="bg-ivory py-24 sm:py-32 lg:py-40">
      <div className="mx-auto grid max-w-[1380px] gap-16 px-5 sm:px-8 lg:grid-cols-12 lg:px-14">
        <Reveal className="lg:col-span-5">
          <Eyebrow>The celebration</Eyebrow>
          <p className="mt-10 font-display text-3xl italic text-emerald/80">{wedding.date.weekday}</p>
          <p className="font-display text-[clamp(7.5rem,16vw,13.5rem)] leading-[0.78] tracking-[-0.05em] text-emerald">
            {wedding.date.day}
          </p>
          <p className="font-display text-[clamp(3rem,5vw,4.8rem)] italic leading-none text-emerald">
            {wedding.date.month}
          </p>
          <p className="mt-4 text-[0.72rem] uppercase tracking-[0.42em] text-gold-ink">{wedding.date.year}</p>
        </Reveal>

        <Reveal className="flex flex-col justify-end lg:col-span-6 lg:col-start-7" delay={0.08}>
          <dl className="space-y-8">
            <div className="border-t border-gold/70 pt-6">
              <dt className="text-[0.66rem] uppercase tracking-[0.3em] text-moss">Time</dt>
              <dd className="mt-3 font-display text-[clamp(2.4rem,4vw,3.6rem)] leading-none text-emerald">
                {wedding.date.time}
              </dd>
              <dd className="mt-2 text-sm text-charcoal/75">{wedding.date.timeZone}</dd>
            </div>
            <div className="border-t border-gold/70 pt-6">
              <dt className="text-[0.66rem] uppercase tracking-[0.3em] text-moss">Celebration</dt>
              <dd className="mt-3 font-display text-[clamp(2.4rem,4vw,3.6rem)] leading-none text-emerald">
                {wedding.celebration}
              </dd>
            </div>
            <div className="border-t border-gold/70 pt-6">
              <dt className="text-[0.66rem] uppercase tracking-[0.3em] text-moss">Hashtag</dt>
              <dd className="mt-3 font-display text-[clamp(2rem,3vw,2.8rem)] italic text-emerald">
                {wedding.hashtag}
              </dd>
            </div>
          </dl>
          <div className="mt-10">
            <CalendarActions />
          </div>
        </Reveal>
      </div>

      <div id="venue" data-nav-theme="light" className="mx-auto mt-24 grid max-w-[1380px] items-end gap-10 px-5 sm:px-8 lg:mt-32 lg:grid-cols-12 lg:px-14">
        <Reveal className="lg:col-span-5">
          <Eyebrow>Venue</Eyebrow>
          <h2 className="mt-6 font-display text-[clamp(2.8rem,4.6vw,4.6rem)] leading-[0.95] tracking-[-0.03em] text-emerald">
            {wedding.venue.name}
          </h2>
          <p className="mt-5 font-display text-2xl italic text-charcoal">
            {wedding.venue.city}, {wedding.venue.country}
          </p>
          <a
            href={wedding.venue.mapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-8 inline-flex items-center gap-3 text-[0.68rem] uppercase tracking-[0.28em] text-emerald"
          >
            <span className="h-px w-8 bg-gold" aria-hidden="true" />
            Open in Maps
          </a>
        </Reveal>
        <Reveal className="lg:col-span-7" delay={0.08}>
          <ImagePlaceholder
            id="venue"
            ratio="landscape"
            treatment="plain"
            sizes="(min-width: 1024px) 52vw, 100vw"
          />
        </Reveal>
      </div>
    </section>
  );
}
