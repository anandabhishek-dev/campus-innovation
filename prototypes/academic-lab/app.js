"use strict";
const lab = window.AcademicLab;
const daySelect = document.getElementById("weekday");
const classes = document.getElementById("classes");
const taskList = document.getElementById("tasks");
const attendanceList = document.getElementById("attendance");
let tasks = lab.newTasks();

function element(tag, className, text) {
  const el = document.createElement(tag);
  if (className) el.className = className;
  if (text !== undefined) el.textContent = text;
  return el;
}
for (const day of lab.days) {
  const option = element("option", "", day);
  option.value = day;
  daySelect.append(option);
}
function renderSchedule() {
  const entries = lab.classesFor(daySelect.value);
  classes.replaceChildren();
  for (const entry of entries) {
    const row = element("li", "class-row");
    row.append(element("span", "class-time", entry.start + " – " + entry.end));
    const detail = element("div");
    detail.append(element("span", "subject", entry.subject), element("span", "meta", entry.room));
    row.append(detail);
    classes.append(row);
  }
  document.getElementById("class-count").textContent = entries.length + (entries.length === 1 ? " class" : " classes");
  document.getElementById("empty").hidden = entries.length > 0;
}
function updateTaskProgress() {
  const progress = lab.taskProgress(tasks);
  document.getElementById("task-count").textContent = progress.complete + " of " + progress.total + " done";
  document.getElementById("task-progress").value = progress.percent;
}
function renderTasks() {
  taskList.replaceChildren();
  for (const task of tasks) {
    const row = element("li");
    const label = element("label", "task-label");
    const check = element("input");
    check.type = "checkbox";
    check.checked = task.done;
    check.addEventListener("change", () => {
      task.done = check.checked;
      updateTaskProgress();
    });
    const detail = element("span");
    detail.append(element("span", "subject", task.title), element("span", "meta", task.subject + " · " + task.due));
    label.append(check, detail);
    row.append(label);
    taskList.append(row);
  }
  updateTaskProgress();
}
function renderAttendance() {
  attendanceList.replaceChildren();
  for (const item of lab.attendance) {
    const value = lab.attendancePercent(item.present, item.total);
    const li = element("li", "attendance-item");
    li.append(
      element("span", "subject", item.subject),
      element("span", "attendance-value", value === null ? "—" : value + "%"),
      element("span", "meta", value === null ? "No recorded classes" : item.present + " of " + item.total + " classes")
    );
    attendanceList.append(li);
  }
}
daySelect.addEventListener("change", renderSchedule);
document.getElementById("reset").addEventListener("click", () => {
  tasks = lab.newTasks();
  daySelect.value = "Monday";
  renderSchedule();
  renderTasks();
  document.getElementById("reset-status").textContent = "Demo reset to the initial sample.";
});
renderSchedule();
renderTasks();
renderAttendance();
