import { Eyebrow } from "@/components/wedding/ornament";
import { ImagePlaceholder } from "@/components/wedding/image-placeholder";
import { Reveal } from "@/components/wedding/reveal";
import { wedding } from "@/lib/wedding";
import { cn } from "@/lib/utils";

export function Story() {
  return (
    <section id="story" data-nav-theme="light" className="bg-ivory py-24 sm:py-32 lg:py-40">
      <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-14">
        <div className="grid items-end gap-8 lg:grid-cols-12">
          <Reveal className="lg:col-span-4">
            <Eyebrow>{wedding.story.eyebrow}</Eyebrow>
            <p className="mt-6 max-w-sm text-base leading-relaxed text-charcoal/80">
              {wedding.story.intro}
            </p>
          </Reveal>
          <Reveal className="lg:col-span-8" delay={0.08}>
            <h2 className="max-w-4xl font-display text-[clamp(3rem,6.2vw,6.4rem)] italic leading-[0.9] tracking-[-0.03em] text-emerald">
              {wedding.story.title}
            </h2>
          </Reveal>
        </div>

        <ol className="mt-20 space-y-24 lg:mt-32 lg:space-y-36">
          {wedding.story.chapters.map((chapter, index) => {
            const reversed = index === 1;
            const isTogether = index === 2;
            return (
              <li
                key={chapter.index}
                className={cn(
                  "grid items-center gap-8 lg:grid-cols-12 lg:gap-6",
                  isTogether && "border-y border-gold/50 bg-[#F5F0E6]/70 px-5 py-12 sm:px-8 lg:px-10 lg:py-16",
                )}
              >
                <Reveal
                  className={cn("lg:col-span-5", reversed && "lg:col-start-8 lg:row-start-1")}
                >
                  <ImagePlaceholder
                    id={chapter.image}
                    ratio={chapter.image === "couple" ? "couple" : "portrait"}
                    treatment={reversed ? "plain" : "framed"}
                    sizes="(min-width: 1024px) 36vw, 100vw"
                    zoomable
                  />
                </Reveal>
                <Reveal
                  delay={0.08}
                  className={cn(
                    "lg:col-span-5",
                    reversed ? "lg:col-start-1 lg:row-start-1" : "lg:col-start-7",
                  )}
                >
                  <p className="font-display text-[4.5rem] leading-none text-emerald/15" aria-hidden="true">
                    {chapter.index}
                  </p>
                  <p className="mt-2 text-[0.68rem] uppercase tracking-[0.3em] text-gold-ink">
                    {chapter.kicker}
                  </p>
                  <h3 className="mt-3 font-display text-[clamp(2.6rem,4vw,4.2rem)] leading-none tracking-[-0.03em] text-emerald">
                    {chapter.title}
                  </h3>
                  <p
                    className={cn(
                      "mt-6 max-w-md border-l border-gold/60 pl-5 font-display text-[clamp(1.45rem,2vw,1.9rem)] italic leading-snug text-charcoal",
                    )}
                  >
                    {chapter.body}
                  </p>
                </Reveal>
              </li>
            );
          })}
        </ol>

        <Reveal className="mt-24 lg:mt-32">
          <div className="mb-5 flex items-end justify-between gap-6">
            <Eyebrow>Wedding gallery</Eyebrow>
            <p className="text-right text-[0.62rem] uppercase tracking-[0.24em] text-moss">
              Moments in Lagos · {wedding.hashtag}
            </p>
          </div>
          <ImagePlaceholder id="gallery" ratio="gallery" treatment="quiet" sizes="100vw" zoomable />
        </Reveal>
      </div>
    </section>
  );
}
