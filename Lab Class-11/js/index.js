document.querySelector()
//student variables without object creation

// var student1={
//  name : "Shipra Roy",
//  roll : 12345,
//  year : "2nd",
//  courses : ["Operating System", "Data Structure", "Algorithm"]}
// document.writeln(student1.name+" "+student1.roll+" "+student1.year+" "+student1.courses+"</br>");

// var student2 = {
//     name : "Rahim",
//     roll : 6789,
//     year : "2nd",
//     courses : ["Operating System", "Data Structure", "Algorithm"]
// }
// document.writeln(student2.name+" "+student2.roll+" "+student2.year+" "+student2.courses+"</br>");

// //usiing constructor
// function Student(name, age, roll, year, courses){
//     this.name = name;
//     this.age = age;
//     this.roll = roll;
//     this.year=year;
//     this.courses = courses;


//     this.display = function(){
//         document.writeln(this.name+" "+this.age+" "+this.roll+" "+this.year+" "+this.courses+"</br>")
        
//     }
// }
// var student3=new Student("Shipra", 123,4007, "1st", ["Operating System", "Data Structure", "Algorithm"]);
// student3.display();

// //student3.courses[2];
// document.writeln(student3.courses[2]);

// //math function
// // document.writeln("</br>");
// // var text=document.getElementById("header1");//document.getElementById("header1").innerText;
// // document.writeln(text);
// // text.innerHTML="Hello";
// // var text1=document.getElementById("header2");
// //text1.innerHTML="<span style='color:red;</span>";
//  document.getElementById("header2").innerHTML = "<span style='color:red;'>Hello, Shipra!</span>";


// //document.writeln(document.getElementById("header1").innerText);

var text3=document.getElementsByName("h3");

document.writeln(text3[1].innerText);

for(let i=0;i<4;i++){
    document.writeln(text3[i].innerText);
}

let users = [
  {
    name: "nipa",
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
    age: 28,
    gender: "female",
  },
];

for (let i = 0; i < users.length; i++) {
  document.writeln(`<b>Name:</b> ${users[i].name}<br>`);
  document.writeln(`<b>Age:</b> ${users[i].age}<br>`);
  document.writeln(`<b>Gender:</b> ${users[i].gender}<br><br>`);
}


// let tags  = document.getElementsByTagName("p");
// for(let i = 0; i < tags.length; i++) {
//     document.writeln(<h2>Paragraph ${i + 1}</h2>);
//     document.writeln(Text: ${tags[i].innerHTML}<br>);
// }
