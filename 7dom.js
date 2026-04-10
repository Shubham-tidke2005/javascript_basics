//get attribute 
let namee=document.querySelector(".box");
console.log(namee.getAttribute("class"))   //box
//setattribute
namee.setAttribute("class","newclassname")  //sets name to attribute
console.log(namee.getAttribute("class"));   //'newclassname'(setattribute changes the name)

//node.style
let divv=document.querySelector("div");
divv.style.backgroundColor="pink"
divv.style.fontSize="50px"
divv.innerText="inner text changed"


//create new tag
let btn=document.createElement("button");
btn.innerText="click me!";  //for displaying append,etc method of any node

let bd=document.body;   
//bd.append(btn);          //consider we want to attach the node (body)
//bd.prepend(btn)            // btn will insert at first

let p1=document.querySelector("p");
//p1.before(btn)               //btn will insert before "p" tag

p1.after(btn)                  //btn will insert after "p" tag

//btn.remove()  //deletes the node