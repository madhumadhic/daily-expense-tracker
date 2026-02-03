let total = 0;

function addExpense() {
    const name = document.getElementById("expenseName").value;
    const amount = document.getElementById("expenseAmount").value;
    const category = document.getElementById("expenseCategory").value;

    if (name === "" || amount === "" || category === "") {
        alert("Please fill all fields");
        return;
    }

    const expenseList = document.getElementById("expenseList");

    const li = document.createElement("li");

    li.innerHTML = `
        <span>${name} (${category}) - ₹${amount}</span>
        <span class="delete" onclick="deleteExpense(this, ${amount})">✖</span>
    `;

    expenseList.appendChild(li);

    total += parseFloat(amount);
    document.getElementById("totalAmount").innerText = total;

    // Clear inputs
    document.getElementById("expenseName").value = "";
    document.getElementById("expenseAmount").value = "";
    document.getElementById("expenseCategory").value = "";
}

function deleteExpense(element, amount) {
    element.parentElement.remove();
    total -= parseFloat(amount);
    document.getElementById("totalAmount").innerText = total;
}
