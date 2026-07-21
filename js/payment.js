// ============================
// Payment System
// Swami Digital Store
// ============================



function buyNow(){


let options = {


key:"YOUR_RAZORPAY_KEY_ID",


amount:4900,


currency:"INR",


name:"Swami Digital Store",


description:"Marathi eBook Purchase",



image:"images/logo.png",



handler:function(response){


alert(
"Payment Successful! Order ID : "
+
response.razorpay_payment_id
);


// Payment नंतर Download Page

window.location.href="download.html";


},



prefill:{


name:"Krishna Mehetre",


email:"mehetrekrishna88@gmail.com",


contact:"9146711191"


},



theme:{


color:"#ff6b00"


}



};



let razorpay = new Razorpay(options);


razorpay.open();


}