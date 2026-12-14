import {
  LayoutDashboard,
  Shirt,
  Sparkles,
  MessageCircle,
  Heart,
  CalendarDays,
  ChartNoAxesColumn,
  Settings,
  UserRound,
} from "lucide-react";

export const mainNavigation = [
  {
    label: "Dashboard",
    path: "/dashboard",
    icon: LayoutDashboard,
  },
  {
    label: "My Wardrobe",
    path: "/wardrobe",
    icon: Shirt,
  },
  {
    label: "AI Outfit Generator",
    path: "/outfit-generator",
    icon: Sparkles,
  },
  {
    label: "AI Stylist",
    path: "/stylist",
    icon: MessageCircle,
  },
  {
    label: "Saved Outfits",
    path: "/saved-outfits",
    icon: Heart,
  },
  {
    label: "Outfit Calendar",
    path: "/calendar",
    icon: CalendarDays,
  },
  {
    label: "Wardrobe Analytics",
    path: "/analytics",
    icon: ChartNoAxesColumn,
  },
];

export const accountNavigation = [
  {
    label: "My Profile",
    path: "/profile",
    icon: UserRound,
  },
  {
    label: "Settings",
    path: "/settings",
    icon: Settings,
  },
];