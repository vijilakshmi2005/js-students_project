

let customerinput="";
for( let i=0;i<someValue;i++)
{
customerinput+=i;
}
document.getElementById("inputtb").innerHTML=customerinput;
 //add btn1
 document.getElementById("btn1").onclick=
 function(){
    window.location.href="add.html";};

     document.getElementById("btn1").addEventListener("click",()=>
 {
    window.location.href="add.html";});