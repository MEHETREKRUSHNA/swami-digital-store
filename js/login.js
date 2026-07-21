import { auth } from "./firebase.js";


import {

signInWithEmailAndPassword

}

from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";



document
.getElementById("login")
.onclick = async()=>{


let email =
document.getElementById("email").value;


let password =
document.getElementById("password").value;



try{


await signInWithEmailAndPassword(
auth,
email,
password
);



window.location.href="admin.html";


}

catch(error){

document.getElementById("msg").innerHTML =
error.message;

console.log(error);

}





}