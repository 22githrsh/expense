"use strict";

const STORAGE_KEY = "expense-tracker-v1";
const $ = (id) => document.getElementById(id);

const el = {
  form: $("expenseForm"), formTitle: $("formTitle"), id: $("expenseId"),
  title: $("title"), amount: $("amount"), category: $("category"),
  date: $("date"), note: $("note"),
  saveBtn: $("saveBtn"), cancelBtn: $("cancelBtn"),
  list: $("list"), empty: $("empty"),
  search: $("search"), filterCat: $("filterCat"), filterMonth: $("filterMonth"),
  sortBy: $("sortBy"), clearFilters: $("clearFilters"), clearAll: $("clearAll"),
  total: $("totalShown"), count: $("countShown"), topCat: $("topCat"),
  toast: $("toast"),
};

let expenses = load();
let toastTimer;

/* ---------- Storage ---------- */
function load() {
  try {
    const data = JSON.parse(localStorage.getItem(STORAGE_KEY));
    return Array.isArray(data) ? data : [];
  } catch {
    return [];
  }
}
function save() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(expenses));
}

/* ---------- Helpers ---------- */
const money = (n) => "₹" + Number(n).toLocaleString("en-IN", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
const uid = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 7);
const today = () => {
  const d = new Date();
  const mm = String(d.getMonth() + 1).padStart(2, "0");
  const dd = String(d.getDate()).padStart(2, "0");
  return `${d.getFullYear()}-${mm}-${dd}`;
};

function escapeHTML(str) {
  const d = document.createElement("div");
  d.textContent = str;
  return d.innerHTML;
}
function toast(msg) {
  el.toast.textContent = msg;
  el.toast.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.toast.classList.remove("show"), 2000);
}

/* ---------- Validation ---------- */
function setError(field, msg) {
  $(field + "Err").textContent = msg;
  el[field].classList.toggle("invalid-input", Boolean(msg));
}
function validate() {
  const title = el.title.value.trim();
  const amount = Math.round((parseFloat(el.amount.value) + Number.EPSILON) * 100) / 100;
  const date = el.date.value;

  setError("title", title ? "" : "Title is required.");
  setError("amount", amount > 0 ? "" : "Amount must be greater than 0.");
  setError("date", date ? "" : "Please select a date.");
  return Boolean(title) && amount > 0 && Boolean(date);
}

/* ---------- CREATE / UPDATE ---------- */
function onSubmit(e) {
  e.preventDefault()
  if (!validate()) return;

  const data = {
    title: el.title.value.trim(),
    amount: Math.round((parseFloat(el.amount.value) + Number.EPSILON) * 100) / 100,
    category: el.category.value,
    date: el.date.value,
    note: el.note.value.trim(),
  };

  if (el.id.value) {
    const i = expenses.findIndex((x) => x.id === el.id.value);
    if (i !== -1) { expenses[i] = { ...expenses[i], ...data } };
    toast("Expense updated");
  } else {
    expenses.push({ id: uid(), ...data });
    toast("Expense added");
  }
  save();
  resetForm();
  render();
}

/* ---------- Edit mode ---------- */
function startEdit(id) {
  const item = expenses.find((x) => x.id === id);
  if (!item) return;
  el.id.value = item.id;
  el.title.value = item.title;
  el.amount.value = item.amount;
  el.category.value = item.category;
  el.date.value = item.date;
  el.note.value = item.note || "";
  el.formTitle.textContent = "Edit expense";
  el.saveBtn.textContent = "Save changes";
  el.cancelBtn.hidden = false;
  el.title.focus();
  render();
}
function resetForm() {
  el.form.reset();
  el.id.value = "";
  el.date.value = "";
  el.formTitle.textContent = "Add expense";
  el.saveBtn.textContent = "Add expense";
  el.cancelBtn.hidden = true;
  ["title", "amount", "date"].forEach((f) => setError(f, ""));
}

/* ---------- DELETE ---------- */
function remove(id) {
  const item = expenses.find((x) => x.id === id);
  if (!item || !confirm(`Delete "${item.title}"?`)) return;
  expenses = expenses.filter((x) => x.id !== id);
  if (el.id.value === id) resetForm();
  save();
  render();
  toast("Expense deleted");
}
function removeAll() {
  if (!expenses.length || !confirm("All expenses will be deleted. Are you sure?")) return;
  expenses = [];
  save();
  resetForm();
  render();
  toast("All expenses deleted");
}

/* ---------- READ (filter, sort, render) ---------- */
function getVisible() {
  const q = el.search.value.trim().toLowerCase();
  const cat = el.filterCat.value;
  const month = el.filterMonth.value;

  const sorters = {
    dateDesc: (a, b) => b.date.localeCompare(a.date),
    dateAsc: (a, b) => a.date.localeCompare(b.date),
    amtDesc: (a, b) => b.amount - a.amount,
    amtAsc: (a, b) => a.amount - b.amount,
  };

  return expenses
    .filter((x) => !q || x.title.toLowerCase().includes(q) || (x.note || "").toLowerCase().includes(q))
    .filter((x) => !cat || x.category === cat)
    .filter((x) => !month || x.date.startsWith(month))
    .sort(sorters[el.sortBy.value]);
}

function render() {
  const rows = getVisible();

  el.list.innerHTML = rows.map((x) => `
    <tr class="${x.id === el.id.value ? "editing" : ""}">
      <td>${escapeHTML(x.date)}</td>
      <td>${escapeHTML(x.title)}${x.note ? `<small>${escapeHTML(x.note)}</small>` : ""}</td>
      <td><span class="tag">${escapeHTML(x.category)}</span></td>
      <td class="num">${money(x.amount)}</td>
      <td class="row-actions">
        <button class="btn small" data-action="edit" data-id="${x.id}">Edit</button>
        <button class="btn small danger" data-action="delete" data-id="${x.id}">Delete</button>
      </td>
    </tr>`).join("");

  el.empty.hidden = rows.length > 0;

  const total = rows.reduce((s, x) => s + Number(x.amount), 0);
  el.total.textContent = money(total);
  el.count.textContent = rows.length;

  const byCat = {};
  rows.forEach((x) => (byCat[x.category] = (byCat[x.category] || 0) + Number(x.amount)));
  const top = Object.entries(byCat).sort((a, b) => b[1] - a[1])[0];
  el.topCat.textContent = top ? `${top[0]} (${money(top[1])})` : "-";
}

/* ---------- Init ---------- */
function init() {
  [...el.category.options].forEach((o) => el.filterCat.add(new Option(o.value, o.value)));
  el.date.value = today();

  el.form.addEventListener("submit", onSubmit);
  el.cancelBtn.addEventListener("click", () => { resetForm(); render(); });
  el.clearAll.addEventListener("click", removeAll);
  el.clearFilters.addEventListener("click", () => {
    el.search.value = ""; el.filterCat.value = ""; el.filterMonth.value = "";
    el.sortBy.value = "dateDesc";
    render();
  });
  el.search.addEventListener("input", render);
  [el.filterCat, el.filterMonth, el.sortBy].forEach((c) => c.addEventListener("change", render));

  el.list.addEventListener("click", (e) => {
    const btn = e.target.closest("button[data-action]");
    if (!btn) return;
    btn.dataset.action === "edit" ? startEdit(btn.dataset.id) : remove(btn.dataset.id);
  });

  render();
}
init();
