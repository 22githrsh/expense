# Expense Tracker: Debug and Extend (2-Hour Lab)

You have been given a **broken** Expense Tracker built with HTML, CSS and vanilla JavaScript. It is meant to be a full CRUD app (Create, Read, Update, Delete), but it contains many bugs. Your job is to find them, fix them, and then extend the app.

## Files

| File | Purpose |
|------|---------|
| `index.html` | Page structure (form, filters, table) |
| `style.css` | Styling |
| `script.js` | App logic and localStorage |

## How to run

Put all files in one folder and open `index.html` in Chrome or Edge. Press `F12` to open DevTools. Check the **Console**, **Elements**, **Network** and **Application > Local Storage** tabs often.

## Rules

- Fix bugs by understanding them. Do not rewrite the whole app.
- Keep a **bug log** (see below). Every fix needs an entry.
- Do not ask for the bug count. Finding all of them is part of the task.
- Test after every fix (small steps).

## Schedule (120 minutes)

| Time | Part | Goal |
|------|------|------|
| 0:00-0:10 | Setup | Open the app, read the code once, note what looks wrong |
| 0:10-0:55 | Part 1: Debug | Make the app fully work: HTML, then CSS, then JS bugs |
| 0:55-1:35 | Part 2: Extend | Build at least 3 features from the list below |
| 1:35-1:50 | Part 3: Test | Run the test checklist and fix what fails |
| 1:50-2:00 | Wrap-up | Finish the bug log and write a short reflection |

## Part 1: Debug

The app should do all of the following when it is fixed:

1. Page loads with styles, no errors in the Console.
2. Adding an expense works without the page reloading.
3. Amount accepts only valid positive numbers.
4. Expenses stay after a page refresh.
5. Edit updates the correct row and keeps its identity.
6. Delete removes only the chosen expense.
7. Total, entry count and top category are correct.
8. Search, category filter, month filter and sorting all work correctly.
9. Buttons show or hide as expected (for example "Cancel edit").
10. Toast message appears after actions.
11. Layout works on a phone-sized screen.
12. Text typed by a user can never break the page or run as code.

Hint: bugs hide in layers. Fixing one problem often reveals the next. Debug in this order: HTML, CSS, JavaScript.

## Part 2: Extend (choose at least 3)

| Feature | Level |
|---------|-------|
| Export expenses to a CSV file | Medium |
| Monthly budget with a warning when exceeded | Medium |
| Category-wise totals shown as bars (no libraries) | Medium |
| Undo for delete (toast with an Undo button) | Hard |
| Dark mode with remembered preference | Medium |
| Import from a CSV file | Hard |
| Pagination (10 rows per page) | Hard |
| Date range filter (from / to) | Medium |

## Part 3: Test checklist

- [ ] Add 5 expenses across 2 months and 3 categories
- [ ] Add with empty title, 0 amount, negative amount, letters in amount
- [ ] Edit an expense and confirm the other rows are unchanged
- [ ] Delete one expense, then refresh the page
- [ ] Search "TEA" and "tea" give the same results
- [ ] Add an expense titled `<b>bold</b>` and check it shows as plain text
- [ ] Resize the browser to 400px wide

## Bug log (copy this table into `BUGLOG.md`)

| # | File | Symptom (what you saw) | Cause | Fix |
|---|------|------------------------|-------|-----|
| 1 | | | | |

## Submit

Submit the folder with your fixed files, your `BUGLOG.md`, and 3 sentences about the hardest bug you fixed and how you found it.

## Grading (100 marks)

| Item | Marks |
|------|-------|
| Bugs fixed correctly | 40 |
| Bug log quality | 15 |
| Extra features | 25 |
| Test checklist completed | 10 |
| Code clarity and reflection | 10 |
