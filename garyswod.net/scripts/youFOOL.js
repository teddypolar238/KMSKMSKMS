const currentDate = new Date();

const startDate = new Date();
startDate.setDate(1); // Set the start date to the 1st of the current month
startDate.setDate(3);

const fish = document.getElementById('fool');

const endDate = new Date();
endDate.setDate(1); // Set the end date to the 31st of the current month
endDate.setDate(3);

if (currentDate >= startDate && currentDate <= endDate) {
  fish.style.display = 'block';
}

document.getElementById("winnie").src = "images/Chronoscarf.png";

//nahhh im a script kiddie D: