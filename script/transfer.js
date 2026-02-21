document.getElementById("transfer-btn").addEventListener("click", function () {
    const transferNumber = getValueFromInput("transfer-number");
    if (transferNumber.length != 11) {
        alert("Inavlid Send Number");
        return;
    }

    const transferAmount = getValueFromInput("transfer-amount");
    if(transferAmount==0){
        alert("Input Send Money Amount");
        return;
    }
    const balance = getBalance();
    console.log(transferAmount);

    const newBalance = balance - Number(transferAmount)

    if (newBalance < 0) {
        alert("Invalid Amount");
        return;
    }
    const transferPin = getValueFromInput("transfer-pin");

    if (transferPin == '1234') {
        alert("Send Money Success");
        setBalance(newBalance);
        history("Send Money", transferAmount);
    } else {
        alert(" Invalid Pin")
    }


})