// ==========================
// Swami Digital Store
// Main JavaScript
// ==========================


// Mobile Menu

const menuBtn = document.querySelector(".menu-btn");
const navLinks = document.querySelector(".nav-links");


if(menuBtn){

    menuBtn.addEventListener("click",()=>{

        if(navLinks.style.display === "flex"){

            navLinks.style.display="none";

        }
        else{

            navLinks.style.display="flex";

            navLinks.style.flexDirection="column";
            navLinks.style.position="absolute";
            navLinks.style.top="70px";
            navLinks.style.right="20px";
            navLinks.style.background="#fff";
            navLinks.style.padding="20px";
            navLinks.style.borderRadius="10px";
            navLinks.style.boxShadow="0 5px 20px rgba(0,0,0,.2)";

        }

    });

}




// Scroll Animation


const sections = document.querySelectorAll("section");


window.addEventListener("scroll",()=>{


sections.forEach(section=>{


let position = section.getBoundingClientRect().top;


let screenPosition = window.innerHeight / 1.2;


if(position < screenPosition){

section.style.opacity="1";
section.style.transform="translateY(0)";

}


});


});





// Current Year Footer

let year = new Date().getFullYear();


let footerText = document.querySelector("footer p");


if(footerText){

footerText.innerHTML =
"© "+year+" Swami Digital Store. All Rights Reserved";

}

function openPayment(){

document.getElementById("paymentBox").style.display="block";

}



function closePayment(){

document.getElementById("paymentBox").style.display="none";

}