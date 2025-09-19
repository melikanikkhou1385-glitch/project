
function showToast(message) {
    const toast = document.getElementById("toast");
    toast.innerHTML = message;
    toast.className = "show";
    setTimeout(function() { toast.className = toast.className.replace("show", ""); }, 3000);
}

function validateForm() {
    const username = document.getElementById("user").value;
    const email = document.getElementById("Email").value;
    const password = document.getElementById("Password").value;
    const trypassword = document.getElementById("tPassword2").value;


    if (username &&  email && password && trypassword) {
        console.log('username:',username,'email:',email,'password:',password);
        
        showToast("Welcome " + username + "!");
    } else {
        showToast("Please fill in all fields.");
    }}
    