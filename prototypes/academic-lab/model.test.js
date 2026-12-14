const { test } = require("node:test");
const assert = require("node:assert/strict");
const lab = require("./model.js");

test("classes on selected day are correctly ordered", () => {
  const data = [
    { day: "Monday", start: "12:00" },
    { day: "Tuesday", start: "09:00" },
    { day: "Monday", start: "08:00" }
  ];
  assert.deepEqual(lab.classesFor("Monday", data).map(c => c.start), ["08:00", "12:00"]);
  assert.equal(data[0].start, "12:00");
});
test("empty day and unrecognised day are safe", () => {
  assert.deepEqual(lab.classesFor("Sunday"), []);
  assert.deepEqual(lab.classesFor("Unknown"), []);
});
test("attendance uses observed totals, with no value for empty or invalid records", () => {
  assert.equal(lab.attendancePercent(17, 20), 85);
  assert.equal(lab.attendancePercent(2, 3), 67);
  assert.equal(lab.attendancePercent(0, 2), 0);
  assert.equal(lab.attendancePercent(0, 0), null);
  assert.equal(lab.attendancePercent(3, 2), null);
  assert.equal(lab.attendancePercent(-1, 3), null);
  assert.equal(lab.attendancePercent(1.5, 3), null);
});
test("task completion responds to changes and resets", () => {
  const tasks = lab.newTasks();
  assert.deepEqual(lab.taskProgress(tasks), { complete: 1, total: 3, percent: 33 });
  tasks[0].done = true;
  assert.deepEqual(lab.taskProgress(tasks), { complete: 2, total: 3, percent: 67 });
  assert.equal(lab.taskProgress(lab.newTasks()).complete, 1);
  assert.deepEqual(lab.taskProgress([]), { complete: 0, total: 0, percent: 0 });
});
