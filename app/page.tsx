import { Celebration } from "@/components/wedding/celebration";
import { Closing } from "@/components/wedding/closing";
import { Countdown } from "@/components/wedding/countdown";
import { Hero } from "@/components/wedding/hero";
import { InvitationShell } from "@/components/wedding/invitation-shell";
import { Navigation } from "@/components/wedding/navigation";
import { Rsvp } from "@/components/wedding/rsvp";
import { Story } from "@/components/wedding/story";
import { Verse } from "@/components/wedding/verse";
import { wedding } from "@/lib/wedding";

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Event",
  name: `Nikah of ${wedding.bride.full} and ${wedding.groom.full}`,
  description: `The nikah of ${wedding.bride.full} and ${wedding.groom.full} in Lagos.`,
  startDate: wedding.date.iso,
  eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode",
  eventStatus: "https://schema.org/EventScheduled",
  location: {
    "@type": "Place",
    name: wedding.venue.name,
    address: {
      "@type": "PostalAddress",
      addressLocality: wedding.venue.city,
      addressCountry: "NG",
    },
  },
};

export default function Home() {
  return (
    <>
      <InvitationShell>
        <Navigation />
        <main id="content">
          <Hero />
          <Story />
          <Verse />
          <Celebration />
          <Countdown />
          <Rsvp />
        </main>
        <Closing />
      </InvitationShell>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
        }}
      />
    </>
  );
}
