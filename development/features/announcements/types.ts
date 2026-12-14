/** Version 1 draft integration contract. All identifiers and inputs here are mock data. */
export const categories = ["Academic", "Event", "Deadline", "Opportunity", "General"] as const;
export type Category = (typeof categories)[number];
export type Priority = "normal" | "important";
export type AnnouncementStatus = "draft" | "published" | "archived";

export type Audience = {
  // null = unrestricted. Non-null lists must be non-empty and valid.
  // OR within a list; AND across branch/year/semester.
  branches: string[] | null;
  years: number[] | null;
  semesters: number[] | null;
};

export type Announcement = {
  id: string;
  title: string;
  body: string; // Plain text for the first release.
  category: Category;
  priority: Priority;
  pinned: boolean;
  audience: Audience;
  status: AnnouncementStatus;
  createdAt: string; // ISO 8601 UTC timestamp.
  publishedAt: string | null;
  expiresAt: string | null; // Exclusive cutoff; null means no expiry.
};

export type DemoViewer = {
  id: string;
  branch: string;
  year: number;
  semester: number;
  role: "student" | "publisher";
};

export type ReadReceipt = {
  announcementId: string;
  viewerId: string;
  readAt: string;
};
