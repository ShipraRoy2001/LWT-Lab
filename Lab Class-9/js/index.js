var a=10;
var a=20;

document.writeln(a);

 let b=100;
 document.writeln(b);
 //let b=200;
 let c="SHIPRA";
 let v=23.444;

 document.writeln(typeof(b));
 document.writeln(typeof(c));
 document.writeln(typeof(v));

 //type casting

 let s=b.toString();
 document.writeln(s);

//number to string
 let x="100.087";
 x=parseInt(x);
 document.writeln("</br>"+typeof(x));

let y=100;
 y=parseFloat(x);
 document.writeln(+typeof(y));

 document.writeln(+Number("SFGFDD"));
 document.writeln(+ Number("100"));

document.writeln(+y.toPrecision(2));
document.writeln(+y.toFixed(3));

// let studFristName=prompt("Enter fist name:");
// let studLastName=prompt("Enter last name:");

//document.writeln("</br> <p style='color:red;'>"+studFristName+" "+studLastName +"</p>");

let num1=prompt("Enter n1:");
let num2=prompt("Enter n2:");

let sum = parseInt(num1) + parseInt(num2);
let sub = parseInt(num1) - parseInt(num2);
let mul = parseInt(num1) * parseInt(num2);
let div = parseInt(num1) / parseInt(num2);
let rem = parseInt(num1) % parseInt(num2);


document.writeln("</br><p style='color:green;'>"+ sum +"</p>");
document.writeln("<p style='color:red;'>"+ sub +"</p>");
document.writeln("<p style='color:blue;'>"+ mul +"</p>");
document.writeln("<p style='color:black;'>"+ div +"</p>");
document.writeln("<p style='color:green;'>"+ rem +"</p>");

//pb2
let n1=prompt("Enter squre of n1:");
let squre=parseInt(n1)*parseInt(n1);
document.writeln("<p style='color:green;'>"+ squre+"</p>");

//pblm3
let f=prompt("Enter f:");
let cT=.56*(f-32);
document.writeln("<p style='color:green;'>"+ cT+"</p>");






 