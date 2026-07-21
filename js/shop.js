import { db } from "./firebase.js";

import {
collection,
getDocs
} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";


const ebookContainer = document.getElementById("ebookContainer");


async function loadEbooks(){


const snapshot = await getDocs(
collection(db,"ebook")
);


ebookContainer.innerHTML="";


snapshot.forEach((book)=>{


let data = book.data();


ebookContainer.innerHTML += `

<div class="ebook-card">


<img src="${data.cover}" alt="ebook cover">


<h3>${data.title}</h3>


<h2>₹${data.price}</h2>


<p>
${data.description}
</p>


<a href="${data.link}" class="buy-btn">

Buy Now

</a>


</div>

`;


});


}


loadEbooks();