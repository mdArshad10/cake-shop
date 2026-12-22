import { ArrowUpRight } from "lucide-react";
import { OccasionIcon } from "@/components/occasion-icon";
import type { ActiveOccasion } from "@/lib/occasions";
import { orderMessage, whatsappOrderLink } from "@/lib/site";

export default function OccasionSpotlight({ active }: { active: ActiveOccasion }) {
  const { occasion, timing } = active;

  return (
    <article className="occasion-spotlight" aria-labelledby="occasion-spotlight-title">
      <div className="occasion-spotlight-mark" aria-hidden="true">
        <OccasionIcon motif={occasion.motif} size={128} />
      </div>
      <div className="occasion-spotlight-copy">
        <p className="eyebrow eyebrow--rose">
          <OccasionIcon motif={occasion.motif} size={14} />
          {timing.badge} · {occasion.eyebrow}
        </p>
        <h3 id="occasion-spotlight-title">{occasion.headline}</h3>
        <p>{occasion.description}</p>
      </div>
      <a
        className="button button--rose"
        href={whatsappOrderLink(orderMessage(occasion.orderItem))}
        target="_blank"
        rel="noreferrer"
      >
        {`Order ${occasion.orderItem}`}
        <ArrowUpRight size={17} aria-hidden="true" />
      </a>
    </article>
  );
}
