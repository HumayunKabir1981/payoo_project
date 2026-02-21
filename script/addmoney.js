
document.getElementById("addMoney-btn").addEventListener("click", function () {
    const selectBank = getValueFromInput("add-money-bank");

    if (selectBank == "Select A Bank") {
        alert(" Invalid BAnk Account Number");
        return;
    }

    const bankAccount = getValueFromInput("addMoney-bankAaccount-number");

    if (bankAccount.length != 11) {
        alert(" Invalid BAnk Account Number");
        return;
    }
    const addAmount = getValueFromInput("addMoney-amount");

    const newBalance = getBalance() + Number(addAmount);

    const pin = getValueFromInput("addMoney-pin");
    if (pin == '1234') {

        alert(`Add Money Success from ${selectBank} at ${new Date()}`)
        setBalance(newBalance);

        // const history = document.getElementById("history-container");

        // const newHistory = document.createElement("div");
        // newHistory.innerHTML = `<div class="tarnsaction-card p-5 bg-base-300  rounded-xl">
        //     Add Money Success from ${selectBank}, Account No ${bankAccount}
        //     Amount $ ${addAmount} at ${new Date()}
        // </div>`
        // history.append(newHistory);

        history("Add Money",addAmount);

    } else {
        alert("Invalid Pin")
    }




})

