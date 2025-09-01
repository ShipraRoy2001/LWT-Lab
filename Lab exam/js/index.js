let users = [
  {
    name: "Shipra",
    age: 30,
    gender: "female",
  },

  {
    name: "nusrat",
    age: 25,
    gender: "female",
  },

  {
    name: "sadia",
    age: 28 ,
    gender: "female",
  },

];

for (var i = 0; i < users.length; i++) {
  document.writeln("<b>Name:</b> " + users[i].name + "<br>");
  document.writeln("<b>Age:</b> " + users[i].age + "<br>");
  document.writeln("<b>Gender:</b> " + users[i].gender + "<br><br>");
}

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
   document.getElementById("min").value = 1;
   document.getElementById("max").value = 50;
   document.getElementById("output").innerText = "Click the button to generate";
 }


// for (let i = 0; i < users.length; i++) {

//   document.writeln(`<b>Name:</b> ${users[i].name}<br>`);
//   document.writeln(`<b>Age:</b> ${users[i].age}<br>`);
//   document.writeln(`<b>Gender:</b> ${users[i].gender}<br><br>`);

// }

var text3=document.getElementsByName("h3");

document.writeln(text3[1].innerText);
for(let i=0;i<4;i++){
    document.writeln(text3[i].innerText);
}
 var text2=document.querySelector('.header2')
 document.writeln(text2.innerText);

 var text3=document.querySelector('.header3')[1];
 document.writeln(text3.innerText);

 var text4=document.querySelector('.header4')
 document.writeln(text4.innerText);

 document.querySelector(".my-div a").innerHTML="newContact";

 

//  var text2=document.querySelector('.header1')
//  document.writeln(text2.innerText);
