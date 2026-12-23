import {
  ArrowDown,
  ArrowUp,
  BicepsFlexed,
  CalendarDays,
  Dumbbell,
  Flame,
  Flower2,
  Footprints,
  House,
  Medal,
  PersonStanding,
  Scale,
  Trophy,
  Truck,
  Weight,
  type LucideIcon,
} from "lucide-react";
import type { ActivityId } from "@/lib/fitness/logic";
import type { CategoryId } from "@/lib/fitness/ladders";

export const activityIcon: Record<ActivityId, LucideIcon> = {
  gym: Dumbbell,
  cardio: Footprints,
  home: House,
  mobility: Flower2,
};

export const categoryIcon: Record<CategoryId, LucideIcon> = {
  bench: Dumbbell,
  squat: PersonStanding,
  deadlift: Weight,
  bicep: BicepsFlexed,
  pullups: ArrowUp,
  dips: ArrowDown,
  ohp: Medal,
  tonnage: Truck,
  streak: Flame,
};

export { CalendarDays, Scale, Trophy };
