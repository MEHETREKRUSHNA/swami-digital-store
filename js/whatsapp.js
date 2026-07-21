// =============================
// WhatsApp Order Button
// =============================


function whatsappOrder(){


let phone="919146711191";


let message=
"Hello Swami Digital Store,%0A%0A"+
"मला AI वापरून महिन्याला ₹10000 कसे कमवायचे eBook खरेदी करायचे आहे.%0A%0A"+
"Price: ₹49";


let url=
"https://wa.me/"
+
phone
+
"?text="
+
message;



window.open(url,"_blank");


}