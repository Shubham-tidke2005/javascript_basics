//event handling in js

let bt1=document.querySelector("#btn1");
bt1.onclick=()=>{
    console.log("button was clicked ones");
    alert("click ones");
}

//envent object info
let infoo=document.querySelector("#info");
infoo.onclick=(evt)=>{
    console.log("printing evt info");
    console.log(evt);
    console.log(evt.type);   //click
    console.log(evt.clientX);
    console.log(evt.clientY);
    console.log(evt.target); //<button id="info">evt info</button>
}

//node.addEventListener(event,callback)  use for doing multiple this on single element
let bt3=document.querySelector(".btn3");

//we can alsso pass event in () brakets
bt3.addEventListener("click",()=>{
    console.log("addevt was cliked 1");
})
// bt3.addEventListener("click",()=>{
//     console.log("addevt was cliked 2");
// })
const fun2=()=>{
    console.log("addevt was cliked 2");
}
bt3.addEventListener("click",fun2)

bt3.addEventListener("click",()=>{
    console.log("addevt was cliked 3");
})
bt3.addEventListener("click",()=>{
    console.log("addevt was cliked 4");
})


bt3.removeEventListener("click",fun2);   //it will not print addevt was cliked 2 (remove)





let bt2=document.querySelector(".btn2");
bt2.ondblclick=()=>{
    console.log("button was clicked double");
    alert("click double");
}

let div3=document.querySelector("#divv");
div3.onmouseover=()=>{
    console.log('mouse');
    alert('mouse over');
}