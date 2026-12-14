export const kinds = ["Notes", "PYQ", "Practice", "Reference", "Video"] as const;
export type ResourceKind = typeof kinds[number];
export interface Resource {
  id: string;
  title: string;
  subject: string;
  kind: ResourceKind;
  url: string;
  description: string;
  status: "pending" | "published" | "rejected";
  created_at: string;
}
export const fixtures: Resource[] = [
  {id:"mock-1", title:"Sample lecture notes — arrays", subject:"CSBB 103", kind:"Notes", description:"Synthetic example for development; not official material.", status:"published", url:"https://example.com/", created_at:"2026-12-12T10:00:00Z"},
  {id:"mock-2", title:"Sample practice paper", subject:"CSBB 102", kind:"PYQ", description:"Placeholder previous-paper listing for testing filters.", status:"published", url:"https://example.com/", created_at:"2026-12-11T10:00:00Z"},
  {id:"mock-3", title:"Sample differentiation practice", subject:"Mathematics", kind:"Practice", description:"Fictional resource card for practising calculations.", status:"published", url:"https://example.com/", created_at:"2026-12-10T10:00:00Z"},
  {id:"mock-4", title:"Sample engineering reference", subject:"Engineering Visualisation", kind:"Reference", description:"Placeholder reference link; not an actual textbook.", status:"published", url:"https://example.com/", created_at:"2026-12-09T10:00:00Z"},
  {id:"mock-5", title:"Sample algorithms video", subject:"CSBB 103", kind:"Video", description:"Placeholder video listing for category testing.", status:"published", url:"https://example.com/", created_at:"2026-12-08T10:00:00Z"},
  {id:"mock-6", title:"My sample draft notes", subject:"CSBB 103", kind:"Notes", description:"Fictional pending submission.", status:"pending", url:"https://example.com/", created_at:"2026-12-14T10:00:00Z"},
  {id:"mock-7", title:"My sample rejected link", subject:"Mathematics", kind:"Reference", description:"Fictional rejected submission.", status:"rejected", url:"https://example.com/", created_at:"2026-12-13T10:00:00Z"},
];
