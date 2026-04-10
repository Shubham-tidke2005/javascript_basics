let btn=document.createElement("button");
let bd=document.body;

bd.prepend(btn);

btn.innerText="click me";
btn.style.backgroundColor="red";
btn.style.color="white"



let cl=document.querySelector(".para");
console.log(cl.getAttribute("class"));

cl.setAttribute("class","new_para");
console.log(cl.getAttribute("class"));


