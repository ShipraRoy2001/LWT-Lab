var a=Number(prompt("Enter the number"));
//var b=Number(prompt("Enter the number"));
//  if(a>10)
//     document.writeln("A  ia gretter  than 10");
//   else
//    document.writeln("A  ia equal  less than or equal 10\n");

//ternery operator
//  a<10?document.writeln("A  is less letter than 10")
//  :document.writeln("A  is gater  to letter than 10");

 (a < 10) 
    ? document.writeln("A is less than 10") 
    : (a == 12) 
        ? document.writeln("A is equal to 12") 
        : document.writeln("A is greater than 12");


//immediately invoked function expretion
(function squre(a){
     document.writeln("</br><span style='color:green'>"+a*a+"</span>");
    // document.writeln("</br><span style='color:green'>"+a*b+"</span>");

})(a);

//array
var names=['Aaa','Bbb','Ccc','Ddd'];
document.writeln("</br><span style='color:green'>"+names+"</span>");

//shift unshift
 names.shift();
  document.writeln(names+"</br>");
 names.unshift('SHIPRA');
  document.writeln(names+"</br>");

 //splice? 


//2D Array
var arry2d=[[1,'a'],[2,'b'],[3,'c'],[4,'d']]
for( let i=0;i<arry2d.length;i++)
{
    for( let j=0;j<arry2d[i].length;j++)
{
    document.writeln(arry2d[i][j]+" ");
}
document.writeln("</br>");
}
document.writeln("</br>");


//sort
var numbers=[12,323,42,3411,786,9865,35678,28]
numbers.sort(function(a,b){
    return a-b;
})
document.writeln(numbers);