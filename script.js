// Shorthand function to get a DOM element by its ID
const $ = (id) => {
  return document.getElementById(id);
};

// Get references to input fields, labels, buttons, and other DOM elements
const incomeInput = $("income");
// Label for showing hints or error messages
const hint = $("hint");
// Input field for deductions
const deductionsInput = $("deductions");
// Input field to display calculated tax (readonly)
const result = $("result");
// Button to calculate tax
const btnCalculate = $("btnCalculate");
// Button to clear input fields and result
const btnClear = $("btnClear");
// Button to restore saved tax records
const btnRestore = $("btnRestore");
// Placeholder for records list (if used)
const recordsList = $("recordsList");

// Event listener: Calculate tax when the "Calculate" button is clicked
btnCalculate.addEventListener("click", () => {
  // Parse input values, default deductions to 0 if empty
  const income = parseFloat(incomeInput.value);
  const deductions = parseFloat(deductionsInput.value)
    ? parseFloat(deductionsInput.value)
    : 0;

  // Validate income input
  if (Number.isNaN(income) || income < 0) {
    hint.textContent = " Please enter a valid positive number.";
    return; // Stop calculation if input is invalid
  }

  // Clear previous hints
  hint.textContent = "";

  // Calculate tax based on income minus deductions
  const tax = calculateTax(income - deductions);

  // Display the tax rounded to 2 decimal places
  result.value = tax.toFixed(2);

  // Save the record to local storage
  saveToLocalStorage(income, deductions, tax);
});

// Event listener: Clear all input fields and result when "Clear" button is clicked
btnClear.addEventListener("click", () => {
  incomeInput.value = "";
  deductionsInput.value = "";
  result.value = "";
});

// Event listener: Restore tax records when "Restore" button is clicked
btnRestore.addEventListener("click", restoreTaxRecords);

// Create a table element to display saved tax records
const recordsTable = document.createElement("table");
// Hide table initially
recordsTable.style.display = "none";
recordsTable.id = "recordsTable";
recordsTable.innerHTML = `
  <table id="recordsTable" border="1">
    <thead>
    <tr>
      <th>#</th>
      <th>Income</th>
      <th>Deductions</th>
      <th>Tax</th>
      <th>DateTime</th>
    </tr>
    </thead>
    <tbody>
  </tbody>
  </table>`;

// Insert the records table right after the "Restore" button
btnRestore.insertAdjacentElement("afterend", recordsTable);

// Get reference to the tbody of the records table for later use
const recordsTableBody = recordsTable.querySelector("tbody");

// Function to calculate income tax based on progressive tax brackets
const calculateTax = (income) => {
  if (income <= 10000) {
    return 0;
  } else if (income <= 40000) {
    return (income - 10000) * 0.1;
  } else if (income <= 100000) {
    return 30000 * 0.1 + (income - 40000) * 0.2;
  } else {
    return 30000 * 0.1 + 60000 * 0.2 + (income - 100000) * 0.3;
  }
};

// Function to save a tax record to browser's local storage
function saveToLocalStorage(income, deductions, tax) {
  let records = localStorage.getItem("taxRecords");
  records = records ? JSON.parse(records) : [];

  // Add new record with current date and time
  records.push({
    income: income,
    deductions: deductions,
    tax: tax,
    time: new Date().toLocaleString(),
  });

  // Save updated records back to local storage
  localStorage.setItem("taxRecords", JSON.stringify(records));
}

// Function to restore and display all saved tax records in the table
function restoreTaxRecords() {
  let records = localStorage.getItem("taxRecords");
  records = records ? JSON.parse(records) : [];
  // Clear previous table rows
  recordsTableBody.innerHTML = "";

  // Iterate through each record and create a table row
  records.forEach((record, index) => {
    const tr = document.createElement("tr");

    tr.innerHTML = `
      <td>${index + 1}</td>
      <td>${record.income}</td>
      <td>${record.deductions}</td>
      <td>${record.tax}</td>
      <td>${record.time}</td>
    `;
    recordsTableBody.appendChild(tr);
    // Show table once there are records
    recordsTable.style.display = "table";
  });
}
