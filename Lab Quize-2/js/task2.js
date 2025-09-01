function generateRandomNumber() {
  const min = parseInt(document.getElementById("min").value);
  const max = parseInt(document.getElementById("max").value);

  if (isNaN(min) || isNaN(max) || min >= max) {
    document.getElementById("output").innerText = "Please enter a valid range.";
    return;
  }

  const random = Math.floor(Math.random() * (max - min + 1)) + min;
  document.getElementById("output").innerText = "Random Number: " + random;
}

 function resetFields() {
   document.getElementById("output").innerText = "Click the button to generate";
 }