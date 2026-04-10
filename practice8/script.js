let col="light";

let btn=document.getElementById("btn");

btn.onclick=()=>{
    if(col==="light"){
        col="dark";
        console.log("changet to dark");
        // document.body.style.backgroundColor="black";
        
        document.body.classList.add(dark);
        document.body.classList.remove(light);
    }else{
        col="light";
        console.log("changet to light");
        // document.body.style.backgroundColor="white";
        document.body.classList.add(light);
        document.body.classList.remove(dark);
    }
}