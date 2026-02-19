function trackShipment() {
let trackingNumber = document.getElementById("trackingNumber").value;

if(trackingNumber === "") {
alert("Please enter a tracking number");
return;
}

document.getElementById("trackingResult").innerHTML =
"<p><strong>Status:</strong> In Transit</p>" +
"<p><strong>Location:</strong> Lagos Distribution Hub</p>" +
"<p><strong>Estimated Delivery:</strong> 3 Days</p>";
}