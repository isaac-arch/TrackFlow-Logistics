<?php include("includes/header.php"); ?>

<div class="section">
<h2>Track Your Shipment</h2>

<input type="text" id="trackingNumber" placeholder="Enter Tracking Number">
<button class="btn" onclick="trackShipment()">Track</button>

<div id="trackingResult" style="margin-top:20px;"></div>

</div>

<?php include("includes/footer.php"); ?>