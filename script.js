
const medicineForm = document.getElementById("medicineForm");
const medicineList = document.getElementById("medicineList");

let medicines = [];


medicineForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const medicine = {
        code: document.getElementById("code").value.trim(),
        name: document.getElementById("name").value.trim(),
        category: document.getElementById("category").value.trim(),
        buyingPrice: Number(document.getElementById("buyingPrice").value),
        sellingPrice: Number(document.getElementById("sellingPrice").value),
        quantity: Number(document.getElementById("quantity").value),
        reorderLevel: Number(document.getElementById("reorderLevel").value),
        expiryDate: document.getElementById("expiryDate").value
    };

    if (medicines.some(item => item.code.toLowerCase() === medicine.code.toLowerCase())) {
        alert("A medicine with this code already exists.");
        return;
    }

    if (medicine.sellingPrice < medicine.buyingPrice) {
        alert("Selling price cannot be lower than buying price.");
        return;
    }

    medicines.push(medicine);

    displayMedicines();
    medicineForm.reset();

    alert("Medicine registered successfully!");
});

// function displayMedicines() {
//     medicineList.innerHTML = "";

//     medicines.forEach(medicine => {
//         const row = document.createElement("tr");

//         [
//             medicine.code,
//             medicine.name,
//             medicine.category,
//             medicine.quantity,
//             medicine.expiryDate
//         ].forEach(value => {
//             const cell = document.createElement("td");
//             cell.textContent = value;
//             row.appendChild(cell);
//         });

//         medicineList.appendChild(row);
//     });
// }
