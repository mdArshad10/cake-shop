import { cacheLife } from "next/cache";
import {
  getActiveOccasion,
  getOccasionTiming,
  istDateString,
  type ActiveOccasion,
} from "@/lib/occasions";

export async function getCurrentOccasion(): Promise<ActiveOccasion | null> {
  "use cache";
  cacheLife({ stale: 300, revalidate: 60, expire: 3600 });

  const today = istDateString(new Date());
  const occasion = getActiveOccasion(today);
  if (!occasion) return null;

  return { occasion, today, timing: getOccasionTiming(occasion, today) };
}
