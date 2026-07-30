import { CalendarClock, LayoutDashboard, DoorOpen } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import type { TranslationKey } from "@/lib/i18n/translations";

export interface NavigationItem {
  translationKey: TranslationKey;
  path: string;
  icon: LucideIcon;
}

export const navigationItems: NavigationItem[] = [
  { translationKey: "navDashboard", path: "/dashboard", icon: LayoutDashboard },
  { translationKey: "navRooms", path: "/rooms", icon: DoorOpen },
  { translationKey: "navBookings", path: "/bookings", icon: CalendarClock },
];
