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




// 🔐 Check Login

onAuthStateChanged(auth, (user)=>{

    if(!user){

        window.location.href="admin-login.html";

    }

});




// 🚪 Logout

document
.getElementById("logoutBtn")
.addEventListener("click", async()=>{

    await signOut(auth);

    window.location.href="admin-login.html";

});




// ➕ Add eBook

document
.getElementById("addBook")
.onclick = async ()=>{


let title =
document.getElementById("title").value;


let price =
document.getElementById("price").value;


let cover =
document.getElementById("cover").value;


let description =
document.getElementById("description").value;


let link =
document.getElementById("link").value;



await addDoc(collection(db,"ebook"),{


title:title,

price:price,

cover:cover,

description:description,

link:link


});



document.getElementById("message").innerHTML =
"✅ eBook Added Successfully";


};

// 🔐 Login Check
onAuthStateChanged(auth, (user)=>{
    if(!user){
        window.location.href="admin-login.html";
    }
});


// 🚪 Logout
document
.getElementById("logoutBtn")
.addEventListener("click", async()=>{
    await signOut(auth);
    window.location.href="admin-login.html";
});


// ➕ Add eBook
document
.getElementById("addBook")
.onclick = async ()=>{

// तुमचा add book code इथे आहे

};


// 📚 Show All eBooks
async function loadBooks(){

const ebookList = document.getElementById("ebookList");

ebookList.innerHTML="Loading...";

const querySnapshot = await getDocs(
collection(db,"ebook")
);

ebookList.innerHTML="";

querySnapshot.forEach((book)=>{

let data = book.data();

ebookList.innerHTML += `

<div class="admin-card">

<img src="${data.cover}" width="100">

<h3>${data.title}</h3>

<p>Price: ₹${data.price}</p>

<button onclick="deleteBook('${book.id}')">
🗑 Delete
</button>

</div>

`;

});

}

loadBooks();


// 🗑 Delete eBook

window.deleteBook = async(id)=>{

let confirmDelete = confirm("Delete this eBook?");

if(confirmDelete){

await deleteDoc(
doc(db,"ebook",id)
);

alert("eBook Deleted");

loadBooks();

}

}