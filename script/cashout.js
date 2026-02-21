
document.getElementById("cashout-btn").addEventListener("click", function (){
    const cashOutNumber =getValueFromInput("cashout-number");
    if(cashOutNumber.length !=11){
         alert("Input Valid Agent Number")
      return;
    }
const cashOutAmount=getValueFromInput("cashout-amount");


    const balance = getBalance();

    const newBalance = balance - Number(cashOutAmount);

    if (newBalance < 0) {
        alert(" Invalid Amount");
        return;
    }
const cashOutPin =getValueFromInput("cashout-pin");

    if (cashOutPin === '1234') {
        setBalance(newBalance);
        alert("Cash Out Success")

        // const history = document.getElementById("history-container");

        // const newHistory = document.createElement("div");
        // newHistory.innerHTML = `<div class="tarnsaction-card p-5 bg-base-300  rounded-xl">
        //     Cash Out Success Amount $ ${cashOutAmount} from ${cashOutNumber},  at ${new Date()}
        // </div>`
        // history.append(newHistory);
        history("Cash Out",cashOutAmount);

    } else {
        alert("Invalid Pin");
        return;
    }
})


// document.getElementById("cashout-btn").addEventListener("click", function () {
//     const cashOutNumber = document.getElementById("cashout-number").value;
    
//     if (cashOutNumber.length != 11) {
//         alert("Input Valid Agent Number")
//         return;
//     }
//     const cashOutAmount = document.getElementById("cashout-amount").value;
//     const balanceAmount = document.getElementById("balance");
//     const balance = balanceAmount.innerText;

//     const newBalance = Number(balance) - Number(cashOutAmount);

//     if (newBalance < 0) {
//         alert(" Invalid Amount");
//         return;
//     }


//     balanceAmount.innerText = newBalance;

//     const cashOutPin = document.getElementById("cashout-pin").value;

//     if (cashOutPin === '1234') {
//         balanceAmount.innerText = newBalance;
//         alert("CAsh Out Success")

//     } else {
//         alert("Invalid Pin");
//     }

// })