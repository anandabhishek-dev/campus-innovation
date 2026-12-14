(function (root, factory) {
  const api = factory();
  if (typeof module === "object" && module.exports) module.exports = api;
  else root.AcademicLab = api;
})(typeof globalThis !== "undefined" ? globalThis : this, function () {
  "use strict";

  const days = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];
  const schedule = [
    { day: "Monday", start: "09:00", end: "10:00", subject: "Programming", room: "Demo Lab A" },
    { day: "Monday", start: "11:00", end: "12:00", subject: "Mathematics", room: "Demo Room 1" },
    { day: "Monday", start: "14:00", end: "15:30", subject: "Design workshop", room: "Demo Studio" },
    { day: "Tuesday", start: "10:00", end: "11:00", subject: "Digital Systems", room: "Demo Room 2" },
    { day: "Tuesday", start: "13:00", end: "14:30", subject: "Programming practice", room: "Demo Lab A" },
    { day: "Wednesday", start: "09:30", end: "10:30", subject: "Mathematics", room: "Demo Room 1" },
    { day: "Thursday", start: "11:00", end: "12:00", subject: "Digital Systems", room: "Demo Room 2" },
    { day: "Friday", start: "09:00", end: "10:00", subject: "Programming", room: "Demo Room 1" },
    { day: "Friday", start: "12:00", end: "13:00", subject: "Design workshop", room: "Demo Studio" }
  ];

  const initialTasks = [
    { id: "t1", title: "Revise arrays", subject: "Programming", due: "This week", done: false },
    { id: "t2", title: "Practice series problems", subject: "Mathematics", due: "This week", done: false },
    { id: "t3", title: "Organise study references", subject: "Personal", due: "This week", done: true }
  ];
  const attendance = [
    { subject: "Programming", present: 17, total: 20 },
    { subject: "Mathematics", present: 15, total: 20 },
    { subject: "Digital Systems", present: 9, total: 10 },
    { subject: "Design workshop", present: 0, total: 0 }
  ];
  function classesFor(day, entries = schedule) {
    if (!days.includes(day)) return [];
    return entries.filter(entry => entry.day === day).sort((a, b) => a.start.localeCompare(b.start));
  }
  function attendancePercent(present, total) {
    if (!Number.isInteger(present) || !Number.isInteger(total) || total <= 0 || present < 0 || present > total) return null;
    return Math.round((present / total) * 100);
  }
  function taskProgress(tasks) {
    const complete = tasks.filter(task => task.done === true).length;
    return { complete, total: tasks.length, percent: tasks.length ? Math.round(complete / tasks.length * 100) : 0 };
  }
  function newTasks() { return initialTasks.map(task => ({ ...task })); }
  return { days, classesFor, attendancePercent, taskProgress, newTasks, attendance };
});
