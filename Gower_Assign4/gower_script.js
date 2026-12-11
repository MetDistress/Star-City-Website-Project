
/* Assignment #5
  
	Author: Christian Gower
	Date:   11-12-2020
	
	File Name: gower_script.js
*/

//officials function, writes the city officials on the index page

function officials() {
	var list = document.getElementById("officialsList");
	
	//HTML Officials list
	var html =`
	<ul>
		<li>Mayor Oliver Queen</li>
		<li>Deputy Mayor Quentin Lance</li>
		<li>Police Captain Dinah Drake</li>
		<li>District Atourney Laurel Lance</li>
	</ul>
	`;
	//Insert the list into the webpage
	list.innerHTML = html;
}

//submitEvents() function

function submitEvents() {
	//Check whether name is filled out
	var n = document.forms["appinfo"]["nBox"].value;
		if (n.trim() == "") {
			alert("Please fill out your name.");
			return false;
		}
	//Check whether email is filled out
	var m = document.forms["appinfo"]["emailBox"].value;
		if (m.trim() == "") {
			alert("Please fill out your Email Address.");
			return false;
		}
	//Check whether phone number is filled out
	var p = document.forms["appinfo"]["phoneBox"].value;
		if (p.trim() == "") {
			alert("Please fill out your Phone Number.");
			return false;
		}
	// Check whether the phone number contains invalid characters
	var allowedCharacters = /^[0-9 ()\-.]+$/;
		if (!allowedCharacters.test(p)) {
			alert("Phone number contains invalid characters.");
			return false;
		}
	//Remove formatting from phone number
	var cleanedPhone = p.replace(/\D/g, "");
	
	//Check whether phone number contains 10 digits
	var phonePattern = /^[0-9]{10}$/;
		if (!phonePattern.test(cleanedPhone)) {
			alert("Please enter a valid 10-digit phone number.");
			return false;
		}
	//Check whether event name is filled out
	var en = document.forms["appinfo"]["enBox"].value;
		if (en.trim() == "") {
			alert("Please fill out the Event Name.");
			return false;
		}
	//Check whther location is selected
	var loc = document.forms["appinfo"]["locList"].value;
		if (loc == "blank") {
			alert("Please select the Location.");
			return false;
		}
	//Check whether date is empty
	var dt = document.forms["appinfo"]["dateBox"].value;
		if (dt == "") {
			alert("Please select an Event Date.");
			return false;
		}
	//Get today's date	
	var today = new Date();
	
	//Set today's time to midnight
	today.setHours(0, 0, 0, 0);
		
	//Separate the event date into parts
	var parts = dt.split("-");
	
	//Create the event date
	var eventDate = new Date(
		parts[0], //Year
		parts[1] -1, //Month
		parts[2] //Day
	);
		
	//Check whether the event date is in the past	
	if (eventDate < today) {
		alert("The Event Date cannot be in the past.");
		return false;
	}
	//Check whether admission cost is selected
	var admission = document.querySelector('input[name="cost"]:checked');
		if (admission == null) {
			alert("Please select an admission cost.")
			return false;
		}
	//Check event description is within character limits
	var description = document.forms["appinfo"]["evDescription"].value;
		if (description.trim() == "") {
			alert("Please enter an Event Description.");
			return false;
		}
		if (description.trim().length < 20) {
			alert("Event Description must contain at least 20 characters.");
			return false;
		}
		if (description.trim().length > 500) {
			alert("Event Description cannot exceed 500 characters.");
			return false;
		}
	return true;
}

// point of interest function 

function poi(location) {
	alert("You clicked on " + location);
}

//business function

function business() {
	var name = ["Big Belly Burger", "Tech Village", "JH Moving and Storage", "Star Labs", "Lance's Grill", "Verdant", "Lockwood Steel"];
	var loc = ["311 Berlanti St", "1492 West-Allen Ave", "1620 7th St", "1006 Garrick Lane", "915 Kripke Ln", "514 12th St", "730 Weisinger Rd"];
	var years = ["Est. 1995", "Est. 1988", "Est. 2012", "Est. 2009", "Est. 2016", "Est. 2012", "Est. 1934"];
	var type = ["Fast Food Restaurant", "Retail and Electronics", "Storage Rental", "Research and Development", "Bar and Grill", "Night Club", "Manufacturing"];
}
	
document.addEventListener("DOMContentLoaded", function() {
	var description = document.getElementById("descBox");
		if (description) {
			description.addEventListener("input",updateCharCounter);
			updateCharCounter();
		}
		if (document.getElementById("officialsList")) {
		officials();
		}
	var dateElement = document.getElementById("date");
		if (dateElement) {
			dateElement.textContent = new Date().toLocaleDateString();
		}
});	

function updateCharCounter() {
	var description = document.getElementById("descBox");
	var charCount = description.value.length;
	var counter = document.getElementById("charCounter");
	counter.textContent = charCount + " / 500 Characters";
}	
