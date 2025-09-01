let users = [
  {
    ID:2001,
    name: "Shipra",
    Section: "2022-23",
    Year: 20,
  },

  {
    ID:2002,
    name: "nusrat",
    Section:"2022-23",
    Year: 20,
  },

  {
    ID:2003,
    name: "sadia",
    Section: "2022-23" ,
    Year: 21,
  },

];
for (var i = 0; i < users.length; i++) {
   document.writeln("<b>ID:</b> " + users[i].ID + "<br>"); 
  document.writeln("<b>Name:</b> " + users[i].name + "<br>");
  document.writeln("<b>Age:</b> " + users[i].Section + "<br>");
  document.writeln("<b>Gender:</b> " + users[i].Year + "<br><br>");
}

users.shift();
 
users.push({
  ID: 2004,
  name: "Mitu",
  Section: "2023-24",
  Year: 19,
});


document.writeln("After add and delete:");
document.writeln("<br>");



for (var i = 0; i < users.length; i++) {
   document.writeln("<b>Name:</b> " + users[i].ID + "<br>"); 
  document.writeln("<b>Name:</b> " + users[i].name + "<br>");
  document.writeln("<b>Age:</b> " + users[i].Section + "<br>");
  document.writeln("<b>Gender:</b> " + users[i].Year + "<br><br>");
}








