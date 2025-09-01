//ternary operator

var a=Number(prompt("Enter the number"));
var b=Number(prompt("Enter the number"));
// if(a>10)
//     document.writeln("A  ia gretter  than 10");
// else
// document.writeln("A  ia equal  less than or equal 10\n");

// a<10?document.writeln("A  ia equal to letter than 10")
// :document.writeln("A  ia equal to letter than 10");
(a>10)?
(a==12)?
  document.writeln("A  is less  than 10")
  :document.writeln("A  is equal than 12")
  :document.writeln("A  is gater to letter than 12");

//function
document.writeln("</br><span style='color:green'>"+squre(a,b)+"</span>");
//squre(a,b);
function squre(a,b){
    // document.writeln("</br><span style='color:green'>"+a*a+"</span>");
    // document.writeln("</br><span style='color:green'>"+a*b+"</span>");
    
    return a*b;
}
//immediately invoked function expretion
(function squre(a,b){
     document.writeln("</br><span style='color:green'>"+a*a+"</span>");
    // document.writeln("</br><span style='color:green'>"+a*b+"</span>");

})(a);

//array
let names=['Aaa','Bbb','Ccc','Ddd'];
document.writeln("</br><span style='color:green'>"+names+"</span>");

let fistname=new Array();
fistname[1]="Eee";
document.writeln("</br><span style='color:green'>"+fistname+"</span>");

//var fistArry=new Array(5);
var fistArry=['anh','sjka','sha','fgh','asn'];

//var SecondArry=new Array(5);
for( let i=0;i<fistArry.length;i++)
{
    document.writeln(fistArry[i]+"+");
}
// fistArry[0]="Asdf";
// fistArry[1]="Bnmb";
// fistArry[2]=12;
// SecondArry[0]="RTyu";
// SecondArry[1]="FGH";
//document.writeln("</br><span style='color:green'>"+fistArry+"</span>");
//document.writeln(fistArry.concat(SecondArry));

//shift and unshift push poop
  fistArry.shift();
  document.writeln(fistArry+"  ");

//splice
//sorting is not possible
var numbers=[12,323,42,3411,786,9865,35678,28]
numbers.sort(function(a,b){
    return a-b;
})
document.writeln(numbers);

//2D Array
var arry2d=[[1,'a'],[2,'b'],[3,'c'],[4,'d']]
for( let i=0;i<arry2d.length;i++)
{
    for( let j=0;j<arry2d[i].length;j++)
{
    document.writeln(arry2d[i][j]+" ");
}
    
}









