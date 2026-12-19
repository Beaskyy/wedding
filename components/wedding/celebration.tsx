import { CalendarActions } from "@/components/wedding/calendar-actions";
import { CopyChip } from "@/components/wedding/copy-chip";
import { GuestGuide } from "@/components/wedding/guest-guide";
import { ImagePlaceholder } from "@/components/wedding/image-placeholder";
import { Eyebrow } from "@/components/wedding/ornament";
import { Reveal } from "@/components/wedding/reveal";
import { VenueMap } from "@/components/wedding/venue-map";
import { wedding } from "@/lib/wedding";

export function Celebration() {
  return (
    <section id="celebration" data-nav-theme="light" className="relative overflow-x-clip bg-ivory py-24 sm:py-32 lg:py-40">
      <div className="mx-auto grid max-w-[1380px] gap-16 px-5 sm:px-8 lg:grid-cols-12 lg:px-14">
        <Reveal className="relative lg:col-span-5">
          <span
            aria-hidden="true"
            lang="ar"
            dir="rtl"
            className="pointer-events-none absolute -top-4 -left-2 select-none font-arabic text-[clamp(10rem,20vw,17rem)] leading-[0.82] text-emerald/[0.08] sm:-left-4"
          >
            {wedding.date.dayArabic}
          </span>
          <div className="relative">
            <Eyebrow>The celebration</Eyebrow>
            <p className="mt-10 font-display text-3xl italic text-emerald/80">{wedding.date.weekday}</p>
            <p className="font-display text-[clamp(7.5rem,16vw,13.5rem)] leading-[0.78] tracking-[-0.05em] text-emerald">
              {wedding.date.day}
            </p>
            <p className="font-display text-[clamp(3rem,5vw,4.8rem)] italic leading-none text-emerald">
              {wedding.date.month}
            </p>
            <p className="mt-4 text-[0.72rem] uppercase tracking-[0.42em] text-gold-ink">{wedding.date.year}</p>
          </div>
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
              <dd className="mt-3 flex flex-wrap items-center justify-between gap-4">
                <span className="font-display text-[clamp(2rem,3vw,2.8rem)] italic text-emerald">
                  {wedding.hashtag}
                </span>
                <CopyChip value={wedding.hashtag} label="Copy hashtag" />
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
          <p className="mt-3 text-sm text-moss">{wedding.venue.accessNote}</p>
          <div className="no-print mt-8 flex flex-wrap items-center gap-5">
            <a
              href={wedding.venue.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-3 text-[0.68rem] uppercase tracking-[0.28em] text-emerald"
            >
              <span className="h-px w-8 bg-gold transition-all duration-300 group-hover:w-12" aria-hidden="true" />
              Open in Maps
            </a>
            <CopyChip value={wedding.venue.full} label="Copy address" />
          </div>
          <VenueMap />
        </Reveal>
        <Reveal className="lg:col-span-7" delay={0.08}>
          <ImagePlaceholder
            id="venue"
            ratio="landscape"
            treatment="plain"
            sizes="(min-width: 1024px) 52vw, 100vw"
            zoomable
          />
        </Reveal>
      </div>

      <div className="mx-auto mt-24 max-w-[1380px] px-5 sm:px-8 lg:mt-32 lg:px-14">
        <div className="grid gap-14 lg:grid-cols-12">
          <Reveal className="lg:col-span-5">
            <Eyebrow>Order of the day</Eyebrow>
            <h2 className="mt-6 font-display text-[clamp(2.4rem,4vw,3.8rem)] italic leading-[0.95] tracking-[-0.03em] text-emerald">
              A morning of prayer, vows, and fellowship.
            </h2>
          </Reveal>

          <Reveal className="lg:col-span-6 lg:col-start-7" delay={0.08}>
            <ol className="divide-y divide-gold/60 border-y border-gold/60">
              {wedding.schedule.map((item) => (
                <li
                  key={item.time}
                  className="group grid gap-3 py-6 transition-colors duration-300 hover:bg-[#F3EEE4]/60 sm:grid-cols-[8rem_minmax(0,1fr)] sm:items-baseline sm:gap-6 sm:px-3 sm:-mx-3"
                >
                  <p className="text-[0.72rem] uppercase tracking-[0.26em] text-gold-ink tabular-nums">
                    {item.time}
                  </p>
                  <div>
                    <h3 className="font-display text-2xl leading-snug text-emerald transition-colors group-hover:text-forest">
                      {item.title}
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-charcoal/80">{item.detail}</p>
                  </div>
                </li>
              ))}
            </ol>
          </Reveal>
        </div>

        <Reveal className="mt-20 grid gap-8 border-t border-gold/60 pt-12 md:grid-cols-3 lg:mt-24" delay={0.08}>
          {wedding.notes.map((note) => (
            <div key={note.label}>
              <p className="text-[0.66rem] uppercase tracking-[0.3em] text-moss">{note.label}</p>
              <h3 className="mt-3 font-display text-[clamp(1.65rem,2.4vw,2.1rem)] leading-tight text-emerald">
                {note.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-charcoal/80">{note.detail}</p>
            </div>
          ))}
        </Reveal>
      </div>

      <GuestGuide />
    </section>
  );
}
