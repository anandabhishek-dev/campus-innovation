import type { NotificationItem } from "./types";
export const currentExamples: NotificationItem[] = [
  { id: "demo-1", category: "connection", title: "New connection request", message: "A fictional student wants to connect with you.", createdAt: "2026-12-14T16:30:00+05:30", readAt: null, actionLabel: "View request", actionPath: "/connections" },
  { id: "demo-2", category: "connection", title: "Connection request accepted", message: "This is a synthetic connection update.", createdAt: "2026-12-14T11:30:00+05:30", readAt: null, actionLabel: "View connections", actionPath: "/connections" },
  { id: "demo-3", category: "recruitment", title: "Sample recruitment campaign: Under review", message: "This fictional application update is visible to its mock applicant.", createdAt: "2026-12-13T09:00:00+05:30", readAt: "2026-12-13T12:00:00+05:30", actionLabel: "Track application", actionPath: "/forms/sample-recruitment" },
];
// Future categories to develop, not implemented in the real site snapshot.
export const futureExamples: NotificationItem[] = [
  { id: "future-1", category: "announcement", title: "Sample campus announcement", message: "Mock event: a campus workshop notice was published.", createdAt: "2026-12-15T09:30:00+05:30", readAt: null, actionLabel: "Read announcement", actionPath: "/hub/announcements" },
  { id: "future-2", category: "assignment", title: "Sample assignment due tomorrow", message: "Mock deadline reminder for a fictional course.", createdAt: "2026-12-15T09:00:00+05:30", readAt: null, actionLabel: "Open assignments", actionPath: "/academics/assignments" },
  { id: "future-3", category: "planner", title: "Sample study session reminder", message: "Mock reminder for your personal schedule.", createdAt: "2026-12-15T08:00:00+05:30", readAt: null, actionLabel: "Open planner", actionPath: "/academics/planner" },
  { id: "future-4", category: "academic", title: "Sample academic resource approved", message: "Mock update: your fictional resource has passed review.", createdAt: "2026-12-15T07:00:00+05:30", readAt: null, actionLabel: "Open resources", actionPath: "/academics/resources" },
  { id: "future-5", category: "system", title: "Sample CAMPUS update", message: "Mock service notice.", createdAt: "2026-12-14T10:00:00+05:30", readAt: null, actionLabel: "Return to CAMPUS", actionPath: "/" },
];
