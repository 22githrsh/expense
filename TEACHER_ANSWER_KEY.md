# Teacher Answer Key (do NOT share with students)

Total planted bugs: 30

## HTML (6)
| # | Bug | Symptom | Fix |
|---|-----|---------|-----|
| 1 | `index.html` links `styles.css`, file is `style.css` | No styling at all | Correct the href |
| 2 | Script tag loads `scripts.js`, file is `script.js` | Nothing works | Correct the src |
| 3 | `<label for="amout">` typo | Clicking label does not focus input | `for="amount"` |
| 4 | Amount input is `type="text"` | Letters accepted | `type="number" min="0" step="0.01"` |
| 5 | Filter select has `id="filtercat"` | JS `$("filterCat")` is null, init crashes | Use `id="filterCat"` |
| 6 | (Related to 5) Console error "Cannot read properties of null" | App dead on load | Same fix as 5 |

## CSS (8)
| # | Bug | Symptom | Fix |
|---|-----|---------|-----|
| 7 | `var(--acent)` typo | Primary button invisible (white text on white) | `var(--accent)` |
| 8 | `.btn { display:inline-block }` overrides `hidden` | "Cancel edit" always visible | Add `[hidden]{display:none !important}` or remove display |
| 9 | `.empty { display:block }` overrides `hidden` | Empty message always visible | Same as 8 |
| 10 | `.toast .show` (descendant selector) | Toast never appears | `.toast.show` |
| 11 | `tr .editing` (descendant selector) | Edited row not highlighted | `tr.editing` |
| 12 | `.num { text-align:left }` | Amounts not right-aligned | `text-align:right` |
| 13 | `@media (max-width: 860)` missing `px` | Mobile layout never applies | `860px` |
| 14 | CSS uses `.invalid-input`, JS adds `.invalid` | Red error border never shows | Rename to one name in both files |

## JavaScript (16)
| # | Bug | Symptom | Fix |
|---|-----|---------|-----|
| 15 | `save()` uses key `"expense-tracker"`, `load()` uses `STORAGE_KEY` | Data lost on refresh | Use `STORAGE_KEY` in both |
| 16 | `onSubmit` has no `e.preventDefault()` | Page reloads on submit | Add it as first line |
| 17 | Validation uses `amount >= 0` | Zero amount allowed | `amount > 0` |
| 18 | Amount stored as string (`el.amount.value`) | Total shows string concatenation | `parseFloat` and round |
| 19 | `expenses[i] = data` | Edited item loses its `id` | `{ ...expenses[i], ...data }` |
| 20 | `resetForm()` does not clear hidden id | After editing, next add overwrites old row | `el.id.value = ""` |
| 21 | `remove()` filters with `===` | Deleting keeps only the deleted item | Use `!==` |
| 22 | `removeAll()` confirm logic `expenses.length && !confirm` | Empty list still proceeds, logic inverted | `!expenses.length \|\| !confirm(...)` |
| 23 | `dateDesc` and `dateAsc` comparators swapped | "Newest first" shows oldest first | Swap them |
| 24 | Search does not lowercase `x.title` | Search is case-sensitive for titles | `x.title.toLowerCase()` |
| 25 | Title, note, category inserted without `escapeHTML` | XSS: `<img onerror>` runs | Wrap in `escapeHTML()` |
| 26 | `data-action="edit"` vs JS checks `"Edit"` | Edit button deletes instead | Compare to `"edit"` |
| 27 | `reduce` over string amounts | Wrong total | Fixed by 18 (or use `Number`) |
| 28 | Top category sorted ascending `a[1]-b[1]` | Shows lowest category | `b[1]-a[1]` |
| 29 | Filters listen to `click`, not `input`/`change` | Filters lag or do not update while typing | Use `input` |
| 30 | `today()` uses `toISOString()` (UTC) | Wrong default date at night in India (before 5:30 AM) | Build date from local `getFullYear/getMonth/getDate` |

## Suggested discussion points
- Why layered bugs hide each other (file names, null ids)
- Descendant selector vs compound selector (`.a .b` vs `.a.b`)
- Why `hidden` can be overridden by `display`
- String vs number types in JS
- XSS and `innerHTML`
