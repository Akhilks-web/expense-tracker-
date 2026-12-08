// Get HTML elements by their IDs
const expenseForm = document.getElementById("expense-form");
const titleInput = document.getElementById("title-input");
const amountInput = document.getElementById("amount-input");
const categoryInput = document.getElementById("category-input");
const totalAmountEl = document.getElementById("total-amount");
const expenseListEl = document.getElementById("expense-list");

// Load saved expenses from localStorage, or start with an empty array
const savedExpenses = localStorage.getItem("expenses");
let expenses = savedExpenses ? JSON.parse(savedExpenses) : [];

// Save the current expenses array to localStorage
function saveExpenses() {
  localStorage.setItem("expenses", JSON.stringify(expenses));
}

// Render the expense list and update the total spent
function renderExpenses() {
  expenseListEl.innerHTML = "";
  let total = 0;

  // Show a message if there are no expenses yet
  if (expenses.length === 0) {
    const emptyItem = document.createElement("li");
    emptyItem.className = "empty-msg";
    emptyItem.textContent = "No expenses added yet.";
    expenseListEl.appendChild(emptyItem);
    totalAmountEl.textContent = "₹0.00";
    return;
  }

  // Loop through each expense and build its list item
  for (let i = 0; i < expenses.length; i++) {
    const expense = expenses[i];
    total += expense.amount;

    const li = document.createElement("li");
    li.className = "expense-item";

    // Left side: title and category
    const infoDiv = document.createElement("div");
    infoDiv.className = "expense-info";

    const titleEl = document.createElement("strong");
    titleEl.textContent = expense.title;

    const categoryEl = document.createElement("span");
    categoryEl.className = "expense-category";
    categoryEl.textContent = expense.category;

    infoDiv.appendChild(titleEl);
    infoDiv.appendChild(categoryEl);

    // Right side: amount and Delete button
    const actionsDiv = document.createElement("div");
    actionsDiv.className = "expense-actions";

    const amountEl = document.createElement("span");
    amountEl.className = "expense-amount";
    amountEl.textContent = "₹" + expense.amount.toFixed(2);

    const deleteBtn = document.createElement("button");
    deleteBtn.className = "delete-btn";
    deleteBtn.textContent = "Delete";

    // Remove this expense when Delete is clicked
    deleteBtn.addEventListener("click", function () {
      expenses.splice(i, 1);
      saveExpenses();
      renderExpenses();
    });

    actionsDiv.appendChild(amountEl);
    actionsDiv.appendChild(deleteBtn);

    li.appendChild(infoDiv);
    li.appendChild(actionsDiv);
    expenseListEl.appendChild(li);
  }

  // Update the total spent at the top
  totalAmountEl.textContent = "₹" + total.toFixed(2);
}

// Handle form submission to add a new expense
expenseForm.addEventListener("submit", function (event) {
  event.preventDefault();

  const title = titleInput.value.trim();
  const amount = parseFloat(amountInput.value);
  const category = categoryInput.value;

  // Validate inputs before adding
  if (title === "" || isNaN(amount) || amount <= 0) {
    return;
  }

  // Add the new expense object to the array
  expenses.push({
    title: title,
    amount: amount,
    category: category
  });

  // Save to localStorage, refresh the UI, and clear the form
  saveExpenses();
  renderExpenses();
  expenseForm.reset();
});

// Display saved expenses when the page first loads
renderExpenses();
