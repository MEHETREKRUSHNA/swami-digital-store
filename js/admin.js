import { auth, db } from "./firebase.js";

import {
onAuthStateChanged,
signOut
} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";

import {
collection,
addDoc,
getDocs,
deleteDoc,
doc
} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";


// 🔐 Login Check

onAuthStateChanged(auth,(user)=>{

if(!user){

window.location.href="admin-login.html";

}

});



// 🚪 Logout

document.getElementById("logoutBtn").onclick = async()=>{

await signOut(auth);

window.location.href="admin-login.html";

};



// ➕ Add eBook

document.getElementById("addBook").onclick = async()=>{


try{


let title = document.getElementById("title").value;
let price = document.getElementById("price").value;
let cover = document.getElementById("cover").value;
let description = document.getElementById("description").value;
let link = document.getElementById("link").value;



if(!title || !price || !cover){

document.getElementById("message").innerHTML =
"⚠️ Please fill all details";

return;

}



await addDoc(collection(db,"ebook"),{

title:title,
price:price,
cover:cover,
description:description,
link:link

});



document.getElementById("message").innerHTML =
"✅ eBook Added Successfully";


// clear form

document.getElementById("title").value="";
document.getElementById("price").value="";
document.getElementById("cover").value="";
document.getElementById("description").value="";
document.getElementById("link").value="";


// reload list

loadBooks();


}

catch(error){

console.log(error);

document.getElementById("message").innerHTML =
"❌ Error: "+error.message;

}


};




// 📚 Show All eBooks

async function loadBooks(){


const ebookList=document.getElementById("ebookList");


ebookList.innerHTML="Loading...";


try{


const querySnapshot = await getDocs(
collection(db,"ebook")
);


ebookList.innerHTML="";


querySnapshot.forEach((book)=>{


let data=book.data();



ebookList.innerHTML += `

<div class="admin-card">

<img src="${data.cover}" width="100">

<h3>${data.title}</h3>

<p>Price: ₹${data.price}</p>

<p>${data.description}</p>

<button onclick="deleteBook('${book.id}')">
🗑 Delete
</button>


</div>

`;


});


}

catch(error){

console.log(error);

ebookList.innerHTML =
"❌ Failed to load eBooks";

}


}



loadBooks();




// 🗑 Delete

window.deleteBook = async(id)=>{


let ok = confirm("Delete this eBook?");


if(ok){


await deleteDoc(
doc(db,"ebook",id)
);


alert("Deleted Successfully");


loadBooks();


}


};