//  var paraID=document.querySelector('#paraID');

// // function addStyle(){
// //     // var paraID=document.querySelector('#paraID');
// //     paraID.style.color="red";
// //     paraID.style.fontSize="3rem";
// //     paraID.style.fontWeight="bold";
// //     paraID.style.fontStyle="italic";
    

// // }

// // function removeStyle(){
// //     paraID.style=" ";
// // }
// //better approch
// function addStyle(){
//     paraID.classList.add("para-style");
// }
// function removeStyle(){
//      paraID.classList=" ";
//  }

//  function next(){
//     location.href="templates/next1.html";
//  }
//  function back(){
//     location.href="../index.html";
//  }
 //addEventListener
//  var button=document.querySelector('#addbutton');
//  button.addEventListener("click",addStyle);

//  function addStyle(){
//     var paraID= document.querySelector('#paraID');
//     paraID.classList.add("para-style");
//     psrsID.classList.toggle("para-style");
//  }

//   var button=document.querySelector('#addbutton');
//  button.addEventListener("click",function(a,b){
//     var paraID=document.querySelector('#paraID');
//     paraID.innerHTML=(a+b)}(1,3))

// const names=['Shipra','Roy','adcd'];
// //for of
// for(let a of names)
//     document.writeln(a+',');

//for inn loop
// let person={
//     id=1,
//     namne='Shipra',
//     profession='teacher'
// };
for(let x in person){
    document.writeln("<br/>"+x+" :"+person[x]);
}
 //for each loop
 document.writeln("<br/>")
var numbers=[1,2,3,4];

numbers.forEach(function(x){
    document.writeln(x+"<br/>");
})

//arroe function
const display=()=>{
    return "<br/> Hello with return arrow function"
}
document.writeln(display());
add=(a,b)=>document.writeln("Add:"+(a+b),"Sub"+(a-b));
add(1,2);
//arrow , map,filter

 

