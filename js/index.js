function validateWithdrawal() {
    let balance = Number(document.getElementById("balance").value);
    let withdrawAmount = Number(document.getElementById("withdrawAmount").value);

    let result = document.getElementById("result");

    if (balance < 0) {
        result.textContent = "Blocked";
    } else if (withdrawAmount > balance) {
        result.textContent = "Denied";
    } else {
        result.textContent = "Approved";
    }
}