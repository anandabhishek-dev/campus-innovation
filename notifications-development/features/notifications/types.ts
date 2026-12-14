// Proposed design contract. There is no dedicated production notification table in the source snapshot.
export type NotificationCategory = "connection" | "recruitment" | "academic" | "announcement" | "assignment" | "planner" | "system";
export interface NotificationItem {
  id: string;
  category: NotificationCategory;
  title: string;
  message: string;
  createdAt: string;
  readAt: string | null;
  actionLabel: string;
  actionPath: string; // production integration must allowlist routes and recheck ownership
}
