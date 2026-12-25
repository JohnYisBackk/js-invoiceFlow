"use strict";

/* ========================================== */
/* SELECT ELEMENTS */
/* ========================================== */

const header = document.querySelector(".header");
const toggleBtn = document.querySelector("#toggleBtn");
const resetBtn = document.querySelector("#resetBtn");
const printBtn = document.querySelector("#printBtn");

const invoiceForm = document.querySelector("#invoiceForm");

const invoiceNumber = document.querySelector("#invoiceNumber");
const issueDate = document.querySelector("#issueDate");
const dueDate = document.querySelector("#dueDate");

const senderName = document.querySelector("#senderName");
const senderEmail = document.querySelector("#senderEmail");
const senderAddress = document.querySelector("#senderAddress");

const recipientName = document.querySelector("#recipientName");
const recipientEmail = document.querySelector("#recipientEmail");
const recipientAddress = document.querySelector("#recipientAddress");

const addItemBtn = document.querySelector("#addItemBtn");
const itemsContainer = document.querySelector("#itemsContainer");
const itemsTotalValue = document.querySelector("#itemsTotalValue");

const previewBusinessName = document.querySelector("#previewBusinessName");
const previewInvoiceNumber = document.querySelector("#previewInvoiceNumber");

const previewSenderName = document.querySelector("#previewSenderName");
const previewSenderEmail = document.querySelector("#previewSenderEmail");
const previewSenderAddress = document.querySelector("#previewSenderAddress");

const previewRecipientName = document.querySelector("#previewRecipientName");
const previewRecipientEmail = document.querySelector("#previewRecipientEmail");
const previewRecipientAddress = document.querySelector(
  "#previewRecipientAddress",
);

const previewIssueDate = document.querySelector("#previewIssueDate");
const previewDueDate = document.querySelector("#previewDueDate");

const previewItemsContainer = document.querySelector("#previewItemsContainer");
const previewTotal = document.querySelector("#previewTotal");

/* ========================================== */
/* DATA / STATE */
/* ========================================== */

const STORAGE_KEY = "invoiceFlow";

const CURRENCY = "EUR";

const DEFAULT_INVOICE = {
  invoiceNumber: "INV-2026-001",
  issueDate: "",
  dueDate: "",
  senderName: "",
  senderEmail: "",
  senderAddress: "",
  recipientName: "",
  recipientEmail: "",
  recipientAddress: "",
};

const DEFAULT_ITEMS = [
  {
    id: 1,
    description: "",
    quantity: 1,
    price: 0,
  },
];

let currentTheme = "dark";
let items = [{ ...DEFAULT_ITEMS[0] }];

/* ========================================== */
/* SAVE / LOAD DATA */
/* ========================================== */

function saveData() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(currentTheme));
}

function loadData() {
  try {
    const storedData = localStorage.getItem(STORAGE_KEY);

    if (!storedData) return;

    const parsedData = JSON.parse(storedData);

    currentTheme = parsedData || "dark";
  } catch (error) {
    console.error("Failed to load data...", error);
  }
}
/* ========================================== */
/* THEME */
/* ========================================== */

function toggleTheme() {
  currentTheme = currentTheme === "dark" ? "light" : "dark";

  document.body.classList.toggle("light-mode", currentTheme === "light");

  saveData();
}

/* ========================================== */
/* FORMAT CURRENCY */
/* ========================================== */

function formatCurrency(amount) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: CURRENCY,
  }).format(amount);
}

/* ========================================== */
/* FORMAT DATE */
/* ========================================== */

function formatDate(date) {
  if (!date) return "—";

  return new Date(date).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
    timeZone: "UTC",
  });
}

/* ========================================== */
/* GET FORM DATA */
/* ========================================== */

function getFormData() {
  const formData = new FormData(invoiceForm);

  return {
    invoiceNumber: formData.get("invoiceNumber"),
    issueDate: formData.get("issueDate"),
    dueDate: formData.get("dueDate"),

    senderName: formData.get("senderName"),
    senderEmail: formData.get("senderEmail"),
    senderAddress: formData.get("senderAddress"),

    recipientName: formData.get("recipientName"),
    recipientEmail: formData.get("recipientEmail"),
    recipientAddress: formData.get("recipientAddress"),
  };
}

/* ========================================== */
/* ADD ITEM */
/* ========================================== */

function addItem() {
  const newItem = {
    id: Date.now(),
    description: "",
    quantity: 1,
    price: 0,
  };

  items.push(newItem);

  renderItems();
}

/* ========================================== */
/* REMOVE ITEM */
/* ========================================== */

function removeItem(id) {
  items = items.filter((item) => item.id !== id);

  renderItems();
}

/* ========================================== */
/* UPDATE ITEM */
/* ========================================== */

function updateItem(id, row) {
  const item = items.find((item) => item.id === id);

  if (!item) return;

  const descriptionInput = row.querySelector(".item-description");
  const quantityInput = row.querySelector(".item-quantity");
  const priceInput = row.querySelector(".item-price");

  item.description = descriptionInput.value;
  item.quantity = quantityInput.validity.valid
    ? Number(quantityInput.value)
    : 0;
  item.price = priceInput.validity.valid ? Number(priceInput.value) : 0;

  const total = item.quantity * item.price;

  row.querySelector(".item-total").textContent = formatCurrency(total);

  calculateTotals();
}

/* ========================================== */
/* CREATE ITEM ROW */
/* ========================================== */

function createItemRow(item) {
  const row = document.createElement("tr");
  row.className = "item-row";
  row.dataset.id = item.id;

  row.innerHTML = `
   <td>
      <input
        type="text"
        class="item-description"
        placeholder="Service description"
        aria-label="Service description"
      />
    </td>

    <td>
      <input
        type="number"
        class="item-quantity"
        min="1"
        aria-label="Quantity"
      />
    </td>

    <td>
      <input
        type="number"
        class="item-price"
        min="0"
        step="0.01"
        aria-label="Unit price"
      />
    </td>

    <td>
      <span class="item-total">
        ${formatCurrency(item.quantity * item.price)}
      </span>
    </td>

    <td>
      <button
        type="button"
        class="remove-item-btn"
        aria-label="Remove item"
      >
        <i data-lucide="trash-2"></i>
      </button>
    </td> 
  `;

  row.querySelector(".item-description").value = item.description;
  row.querySelector(".item-quantity").value = item.quantity;
  row.querySelector(".item-price").value = item.price;

  return row;
}

/* ========================================== */
/* RENDER ITEMS */
/* ========================================== */

function renderItems() {
  itemsContainer.innerHTML = "";

  items.forEach((item) => {
    const row = createItemRow(item);

    itemsContainer.appendChild(row);
  });

  lucide.createIcons();

  calculateTotals();
  renderInvoice();
}

/* ========================================== */
/* CALCULATE TOTALS */
/* ========================================== */

function calculateTotals() {
  const total = items.reduce((sum, item) => {
    return sum + item.quantity * item.price;
  }, 0);

  itemsTotalValue.textContent = formatCurrency(total);
  previewTotal.textContent = formatCurrency(total);
}

/* ========================================== */
/* RENDER INVOICE */
/* ========================================== */

function renderInvoice() {
  const data = getFormData();

  previewBusinessName.textContent = data.senderName || "Your Business";
  previewInvoiceNumber.textContent =
    data.invoiceNumber || DEFAULT_INVOICE.invoiceNumber;

  previewSenderName.textContent = data.senderName || "Your Business";
  previewSenderEmail.textContent = data.senderEmail || "—";
  previewSenderAddress.textContent = data.senderAddress || "—";

  previewRecipientName.textContent = data.recipientName || "Client Name";
  previewRecipientEmail.textContent = data.recipientEmail || "—";
  previewRecipientAddress.textContent = data.recipientAddress || "—";

  previewIssueDate.textContent = formatDate(data.issueDate);
  previewDueDate.textContent = formatDate(data.dueDate);

  previewItemsContainer.innerHTML = "";

  items.forEach((item) => {
    const row = document.createElement("tr");

    row.insertCell().textContent = item.description || "Service description";
    row.insertCell().textContent = item.quantity;
    row.insertCell().textContent = formatCurrency(item.price);
    row.insertCell().textContent = formatCurrency(item.quantity * item.price);

    previewItemsContainer.appendChild(row);
  });
}

/* ========================================== */
/* RESET INVOICE */
/* ========================================== */

function resetInvoice() {
  invoiceForm.reset();

  items = [{ ...DEFAULT_ITEMS[0] }];

  renderItems();
}

/* ========================================== */
/* PRINT INVOICE */
/* ========================================== */

function printInvoice() {
  window.print();
}

/* ========================================== */
/* EVENT LISTENERS */
/* ========================================== */

toggleBtn.addEventListener("click", toggleTheme);

addItemBtn.addEventListener("click", addItem);

itemsContainer.addEventListener("click", (event) => {
  const removeBtn = event.target.closest(".remove-item-btn");

  if (!removeBtn) return;

  const row = removeBtn.closest(".item-row");
  const id = Number(row.dataset.id);

  removeItem(id);
});

itemsContainer.addEventListener("input", (event) => {
  const row = event.target.closest(".item-row");

  if (!row) return;

  const id = Number(row.dataset.id);

  updateItem(id, row);
});

invoiceForm.addEventListener("input", renderInvoice);

invoiceForm.addEventListener("submit", (event) => {
  event.preventDefault();
});

resetBtn.addEventListener("click", resetInvoice);

printBtn.addEventListener("click", printInvoice);

/* ========================================== */
/* INITIALIZE APP */
/* ========================================== */

function initApp() {
  loadData();

  document.body.classList.toggle("light-mode", currentTheme === "light");

  renderItems();
}

initApp();
