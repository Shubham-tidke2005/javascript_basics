//fetch api provides (sending & receiving) resources
//let varr=fetch(url,[options])
let url="https://jsonplaceholder.typicode.com/todos";
let info=fetch(url);
console.log(info);

let bt=document.querySelector(".btn");
let tex=document.querySelector("#tex");

// let getdata=async ()=>{
//     console.log("getting data");
//     let data=await fetch(url);
//     console.log(data.status);
//     let uasable_data=await data.json();
//     console.log("usable data: ",uasable_data);

// }
// bt.addEventListener("click",getdata);


let getData=()=>{
    fetch(url)
    .then((resp)=>{
        return resp.json();
    })
    .then((data)=>{
        console.log("data: ",data);
    })
}
bt.addEventListener("click",getData);


//AJAX   JAVASCRIPT AND XML
//JSON   JAVASCRIPT OBJECT NOTATION


//printing the inside tex
