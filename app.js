const form = document.getElementById("expense-form");
const list = document.getElementById("list");
const totalText = document.getElementById("total");
let total = 0;
let expenses = JSON.parse(localStorage.getItem("expenses")) || [];

function show(expense){
    //make a row and two cells
    const row = document.createElement("tr");
    const nameCell = document.createElement("td");
    const amountCell = document.createElement("td");
    const deleteCell = document.createElement("td");

    //fill the cells
    nameCell.textContent = expense.name;
    amountCell.textContent = expense.amount;

    const deleteButton = document.createElement("button");
    deleteButton.textContent = "Delete";
    deleteCell.appendChild(deleteButton);

    deleteButton.addEventListener("click", function(){
        if(!confirm("Delete this expenses ?")) return;
        expenses.splice(expenses.indexOf(expense), 1);
        localStorage.setItem("expenses", JSON.stringify(expenses));
        location.reload();
    });

    //cells go in the row, row goes in the table 
    row.appendChild(nameCell);
    row.appendChild(amountCell);
    row.appendChild(deleteCell);
    list.appendChild(row);

    total = total + expense.amount;
    totalText.textContent = total.toFixed(2);
}

expenses.forEach(show);

form.addEventListener("submit", function (event) {
    event.preventDefault(); //don't reload the page

    const name = document.getElementById("name").value;
    const amount = Number(document.getElementById("amount").value);
    const expense = {name: name, amount: amount};

    expenses.push(expense);
    localStorage.setItem("expenses", JSON.stringify(expenses));
    show(expense);
    form.reset();
});
