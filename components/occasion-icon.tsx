import {
  Flag,
  Flame,
  Flower2,
  Gift,
  Heart,
  Leaf,
  MoonStar,
  Music,
  Palette,
  Snowflake,
  Sparkles,
  Sun,
} from "lucide-react";
import type { OccasionMotif } from "@/lib/occasions";

const motifIcons = {
  snowflake: Snowflake,
  sparkles: Sparkles,
  sun: Sun,
  flag: Flag,
  heart: Heart,
  flower: Flower2,
  palette: Palette,
  moon: MoonStar,
  gift: Gift,
  flame: Flame,
  leaf: Leaf,
  music: Music,
} satisfies Record<OccasionMotif, typeof Snowflake>;

export function OccasionIcon({
  motif,
  size = 15,
}: {
  motif: OccasionMotif;
  size?: number;
}) {
  const Icon = motifIcons[motif];
  return <Icon size={size} aria-hidden="true" />;
}
