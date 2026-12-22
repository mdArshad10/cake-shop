import { ArrowUpRight } from "lucide-react";
import { OccasionIcon } from "@/components/occasion-icon";
import type { ActiveOccasion } from "@/lib/occasions";
import { orderMessage, whatsappOrderLink } from "@/lib/site";

export default function OccasionBanner({ active }: { active: ActiveOccasion }) {
  const { occasion, timing } = active;

  return (
    <aside className="occasion-banner" aria-label={`${occasion.name} order reminder`}>
      <div className="occasion-banner-inner">
        <p className="occasion-banner-copy">
          <OccasionIcon motif={occasion.motif} />
          <span>{timing.phrase}</span>
        </p>
        <a
          className="occasion-banner-link"
          href={whatsappOrderLink(orderMessage(occasion.orderItem))}
          target="_blank"
          rel="noreferrer"
        >
          {occasion.bannerCta}
          <ArrowUpRight size={13} aria-hidden="true" />
        </a>
      </div>
    </aside>
  );
}
