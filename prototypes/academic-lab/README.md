# Academic Lab

A standalone experiment for the [Today's academic dashboard proposal](../../proposals/example-today-dashboard.md). It illustrates how a single page might show a selected day's classes, study tasks and self-reported attendance. The sample schedule, course names, tasks and attendance figures are fictional and not institute records.

## Run

Open `index.html` directly in a browser. No dependencies, connection, account, environment configuration or backend required.

- Select a weekday to inspect the sample schedule.
- Mark tasks complete or incomplete; progress updates for the current browser session until you refresh the page.
- Use the reset button to restore the demo sample.
- Compare an occupied day and the empty Sunday state.

## Test

With Node.js installed, run:

```bash
node --test model.test.js
```

The tests check schedule ordering, empty-day handling, attendance arithmetic and task progress. For manual review, check mobile layout, keyboard controls, screen reader labels and reset behaviour.

## Files

- `index.html` — interface
- `styles.css` — visual styling
- `model.js` — mock data and pure functions
- `app.js` — view and interactions
- `model.test.js` — tests

This is an illustrative sandbox, not a production feature or actual code from CAMPUS. It makes no network requests, doesn't store real user data, and doesn't calculate official attendance requirements. Task changes reset on page reload.
