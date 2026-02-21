document.getElementById("login-btn").addEventListener("click", function() {
     const phoneNum=document.getElementById("input-number").value;
    const pinNum=document.getElementById("input-pin").value;

    if(phoneNum=='01234567890' && pinNum=='1234'){
        window.location.assign("home.html") ;
    }else{
        alert("Invalid phone number or PIN. Please try again.");
        return;
    }


});

   
