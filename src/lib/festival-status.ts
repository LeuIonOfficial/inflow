import type { Festival } from "@/lib/schemas/festival";

export const festivalStatusStyles: Record<Festival["status"], string> = {
  upcoming:
    "bg-blue-500/10 text-blue-600 dark:text-blue-400 border-blue-500/20",
  completed:
    "bg-green-500/10 text-green-600 dark:text-green-400 border-green-500/20",
  cancelled: "bg-red-500/10 text-red-600 dark:text-red-400 border-red-500/20",
};

export const festivalStatusLabels: Record<Festival["status"], string> = {
  upcoming: "Upcoming",
  completed: "Completed",
  cancelled: "Cancelled",
};
