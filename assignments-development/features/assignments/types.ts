// Proposed sandbox contract; not an existing production database table.
export type AssignmentStatus = "pending" | "in_progress" | "completed";
export type Priority = "low" | "medium" | "high";
export type Assignment = {
  id: string;
  subjectCode: string;
  title: string;
  description: string;
  dueAt: string; // ISO 8601 with offset; interpret deadlines in IST.
  priority: Priority;
  status: AssignmentStatus;
  scope: "personal" | "shared";
  attachmentUrls: string[];
  subtasks: { id: string; title: string; completed: boolean }[];
};
