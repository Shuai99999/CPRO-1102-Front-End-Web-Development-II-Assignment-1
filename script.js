const $ = (id) => {
  return document.getElementById(id);
};

const incomeInput = $("income");
const hint = $("hint");
const deductionsInput = $("deductions");
const result = $("result");
const btnCalculate = $("btnCalculate");
const btnClear = $("btnClear");
const btnRestore = $("btnRestore");
const recordsList = $("recordsList");

btnCalculate.addEventListener("click", () => {
  const income = parseFloat(incomeInput.value);
  const deductions = parseFloat(deductionsInput.value)
    ? parseFloat(deductionsInput.value)
    : 0;
  if (Number.isNaN(income) || income < 0) {
    hint.textContent = "⚠️ Please enter a valid positive number.";
    return;
  }
  hint.textContent = "";
  const tax = calculateTax(income - deductions);
  result.value = tax.toFixed(2);
  saveToLocalStorage(income, deductions, tax);
});

btnClear.addEventListener("click", () => {
  incomeInput.value = "";
  deductionsInput.value = "";
  result.value = "";
});

btnRestore.addEventListener("click", restoreTaxRecords);

const recordsTable = document.createElement("table");
recordsTable.style.display = "none";
recordsTable.id = "recordsTable";
recordsTable.innerHTML = `
  <table id="recordsTable" border="1">
    <thead>
    <tr>
      <th>#</th>
      <th>Income</th>
      <th>Deductions</th>
      <th>tax</th>
      <th>DateTime</th>
    </tr>
    </thead>
    <tbody>
  </tbody>
  </table>`;

btnRestore.insertAdjacentElement("afterend", recordsTable);
const recordsTableBody = recordsTable.querySelector("tbody");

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

function saveToLocalStorage(income, deductions, tax) {
  let records = localStorage.getItem("taxRecords");
  records = records ? JSON.parse(records) : [];

  records.push({
    income: income,
    deductions: deductions,
    tax: tax,
    time: new Date().toLocaleString(),
  });

  localStorage.setItem("taxRecords", JSON.stringify(records));
}

function restoreTaxRecords() {
  let records = localStorage.getItem("taxRecords");
  records = records ? JSON.parse(records) : [];
  recordsTableBody.innerHTML = "";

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
    recordsTable.style.display = "table";
  });
}
