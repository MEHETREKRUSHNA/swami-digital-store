import { db } from "./firebase.js";

import {
collection,
getDocs
}
from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";


const ebookContainer = document.getElementById("ebook-container");


const querySnapshot = await getDocs(
collection(db,"ebook")
);


ebookContainer.innerHTML="";


querySnapshot.forEach((doc)=>{


const book = doc.data();


ebookContainer.innerHTML += `


<div class="ebook-card">



<img src="${book.cover}" alt="ebook">


<div class="ebook-content">


<h2>
${book.title}
</h2>


<p>
${book.description}
</p>


<ul class="ebook-features">

<li>✅ AI Tools माहिती</li>

<li>✅ Online Business Ideas</li>

<li>✅ Step by Step Guide</li>

<li>✅ Beginner Friendly</li>

</ul>


<div class="ebook-price">
₹${book.price}
</div>


<a href="${book.link}" class="buy-btn">
🛒 Buy Now
</a>


</div>


</div>


`;


});