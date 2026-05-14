import type { NavigationItem, SidebarFooterItem } from "componentiq";
import {
  BarChart3,
  CalendarDays,
  CheckCircle2,
  CircleHelp,
  LayoutDashboard,
  LogOut,
  Settings,
  Users,
} from "lucide-react";

export const metrics = [
  {
    label: "Total Projects",
    value: "24",
    note: "Increased from last month",
    active: true,
  },
  { label: "Ended Projects", value: "10", note: "Increased from last month" },
  { label: "Running Projects", value: "12", note: "Increased from last month" },
  { label: "Pending Project", value: "2", note: "On Discuss" },
];

export const navigation: NavigationItem[] = [
  {
    id: "dashboard",
    title: "Dashboard",
    href: "#dashboard",
    icon: <LayoutDashboard className="size-4" />,
    section: "Menu",
  },
  {
    id: "tasks",
    title: "Tasks",
    href: "#tasks",
    icon: <CheckCircle2 className="size-4" />,
    badge: "12+",
    section: "Menu",
  },
  {
    id: "calendar",
    title: "Calendar",
    href: "#calendar",
    icon: <CalendarDays className="size-4" />,
    section: "Menu",
  },
  {
    id: "analytics",
    title: "Analytics",
    href: "#analytics",
    icon: <BarChart3 className="size-4" />,
    section: "Menu",
  },
  {
    id: "team",
    title: "Team",
    href: "#team",
    icon: <Users className="size-4" />,
    section: "Menu",
  },
];

export const sidebarFooter: SidebarFooterItem[] = [
  { id: "settings", title: "Settings", icon: <Settings className="size-4" /> },
  { id: "help", title: "Help", icon: <CircleHelp className="size-4" /> },
  { id: "logout", title: "Logout", icon: <LogOut className="size-4" /> },
];

export const projects = [
  ["Develop API Endpoints", "Nov 26, 2024", "success"],
  ["Onboarding Flow", "Nov 28, 2024", "completed"],
  ["Build Dashboard", "Nov 30, 2024", "success"],
  ["Optimize Page Load", "Dec 5, 2024", "pending"],
  ["Cross-Browser Testing", "Dec 6, 2024", "neutral"],
] as const;

export const collaborators = [
  ["Alexandra Deff", "Github Project Repository", "Completed", "completed"],
  ["Edwin Adenike", "User Authentication System", "In Progress", "success"],
  ["Isaac Oluwatemilorun", "Search and Filter Functionality", "Pending", "pending"],
  ["David Oshodi", "Responsive Layout for Homepage", "In Progress", "success"],
] as const;

export const analytics = [
  ["Planning", 74],
  ["Design", 68],
  ["Development", 58],
  ["QA", 46],
] as const;
