let val=document.querySelector("h2")
val.innerText=val.innerText+"  shubham op";


let dias=document.querySelectorAll(".box");
// dias[0].innerText="i am first box";
// dias[1].innerText="i am second box";
// dias[2].innerText="i am third box";

let idx=0;
for(let divv of dias){
    divv.innerText=`box no ${idx}`
    idx++;
}