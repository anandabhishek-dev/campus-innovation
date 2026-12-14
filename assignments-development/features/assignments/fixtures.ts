import type { Assignment } from "./types";
export const assignments: Assignment[] = [
  {id:"demo-1", subjectCode:"CSBB 103", title:"Arrays and functions", description:"Fictional task for practising C programming.", dueAt:"2026-12-16T17:00:00+05:30", priority:"high", status:"pending", scope:"shared", attachmentUrls:[], subtasks:[{id:"sub-1",title:"Review examples",completed:false}]},
  {id:"demo-2", subjectCode:"Mathematics", title:"Problem set", description:"Fictional revision exercise.", dueAt:"2026-12-18T23:59:00+05:30", priority:"medium", status:"in_progress", scope:"personal", attachmentUrls:[], subtasks:[]},
  {id:"demo-3", subjectCode:"CSBB 102", title:"Revision notes", description:"Fictional completed task.", dueAt:"2026-12-13T20:00:00+05:30", priority:"low", status:"completed", scope:"personal", attachmentUrls:[], subtasks:[]},
  {id:"demo-4", subjectCode:"Engineering Visualisation", title:"Drawing practice", description:"Fictional overdue task for testing.", dueAt:"2026-12-12T17:00:00+05:30", priority:"high", status:"pending", scope:"personal", attachmentUrls:[], subtasks:[]},
];
