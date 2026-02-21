
function getValueFromInput(id) {
    const input = document.getElementById(id);
    const value = input.value;
    return value;
}


function getBalance() {
    const balanceAmount = document.getElementById("balance");
    const balance = balanceAmount.innerText;
    return Number(balance);
}


function setBalance(value) {
    const balanceAmount = document.getElementById("balance");
    balanceAmount.innerText = value;
}


function showOnly(id) {
    const addMoney = document.getElementById("addMoney");
    const cashOut = document.getElementById("cashOut");
    const history = document.getElementById("history");
    const transferMoney = document.getElementById("transferMoney");

    addMoney.classList.add("hidden");
    cashOut.classList.add("hidden");
    history.classList.add("hidden");
    transferMoney.classList.add("hidden");

    const show = document.getElementById(id);
    show.classList.remove("hidden");

}

function history(section, amount) {
        const history = document.getElementById("history-container");
    const newHistory = document.createElement("div");
    newHistory.innerHTML = `<div class="tarnsaction-card p-5 bg-base-300  rounded-xl">
            ${section} Success 
            Amount $ ${amount} at ${new Date()}
        </div>`
    history.append(newHistory);
}