//Callbacks, Promises & Async Await
//console.log("hello shubham");

/*
//Synchronous(one after one execution(sequence))
console.log("statement 1")
console.log("statement 2")
console.log("statement 3")

//ASynchronous(not in sequence(same code may wait))
function hello(){
    console.log("hello");
}

setTimeout(hello,2000);   //hello will print after 5sec

//anathor way to write
setTimeout(()=>{
    console.log("shubham");
},2000)

console.log("statement 4");    //this will execute first before(hello,shubham)
console.log("statement 5");



//callBack(function passed as the parameter in another function)
function sum(a,b){
    console.log(a+b);
}

function calculate(a,b,sumCallback){
    sumCallback(a,b);
}

calculate(5,7,sum);   //12

calculate(5,7,(a,b)=>{
    console.log(a*b);     //35
})



//Callback hell(nested callbacks(Pyramid of Doom))
//give function
function getData(id){
    setTimeout(()=>{
        console.log("data: ",id);
    },2000)
}

getData(2);
getData(3);
getData(4);    //all the methos will print simultaniously not gap of 2sec




//solution of such problem
function getData_new(id,getNextData){
    setTimeout(()=>{
        console.log("data: ",id);
        if(getNextData){
            getNextData();
        }
    },2000)
}

//callback hell
console.log("getting data of 2.....");
getData_new(2,()=>{
    console.log("getting data of 3.....");
    getData_new(3,()=>{
        console.log("getting data of 4.....");
        getData_new(4,()=>{
            console.log("getting data of 5.....");
            getData_new(5);
        });
    });
});
*/


//Promises(pending/resolve/rejects callbacks)  //run on browser
// let prom=new Promise((resolve,rejects)=>{
//     console.log("hello shubahm");
//     //rejects("rejectss");
//     resolve("resolvee");
// });


// function getData_new(id,getNextData){
//     return new Promise((resolve,rejects)=>{
//         setTimeout(()=>{
//             console.log("data: ",id);
//             resolve("sucess");
//             if(getNextData){
//                 getNextData();
//             }
//         },2000);
//     });
// }


// let getPromis=()=>{
//     return new Promise((resolve,rejects)=>{
//         console.log("message: ","sucess");
//         resolve("done");
//     });
// }

// let rejectss=()=>{
//     return new Promise((resolve,rejects)=>{
//         console.log("message: ","somethis wrong");
//         rejects("error");
//     });
// }

// let prom=getPromis();
// prom.then((succ)=>{
//     console.log("then: ",succ)
// })

// let prom_res=rejectss();
// prom_res.catch((err)=>{
//     console.log("catch: ",err)
// })




// let func1=()=>{
//     return new Promise((resolve,rejects)=>{
//         setTimeout(()=>{
//             console.log("func1");
//             resolve("1 done");
//         },2000)
//     });
// }

// let func2=()=>{
//     return new Promise((resolve,rejects)=>{
//        setTimeout(()=>{
//             console.log("func2");
//             resolve("2 done");
//         },2000)
//     });
// }

// console.log("running func1........");
// let v1=func1();
// v1.then((f1)=>{
//     console.log(f1);
// })

// console.log("running func2........");
// let v2=func2();
// v2.then((f2)=>{
//     console.log(f2);
// })



// function daata(id){
//     return new Promise((resolve,rejects)=>{
//         setTimeout(()=>{
//             console.log("data: ",id);
//             resolve("sucess");
//         },2000);
//     });
// }


// let vl=daata(9);
// vl.then((pp)=>{
//     console.log("pp: ",pp);   //pp:  sucess
// })

//RESOLVING CALLBACK HELL
// daata(1).then((dd)=>{
//     console.log("dd: ",dd);
//     return daata(2);
// }).then((dd)=>{
//     console.log("dd: ",dd);
//     return daata(3);
// }).then((dd)=>{
//     console.log("dd: ",dd);
//     return daata(4);
// }).then((dd)=>{
//     console.log("dd: ",dd);
// })


//ASYNC-AWAIT

// function api(){
//     return new Promise((resolve,rejects)=>{
//         setTimeout(()=>{
//             console.log("api function");
//             resolve("reslovee");
//         },2000)
//     })
// }

// async function call_api(){
//     await api();   //wait for this fuction till execution
//     console.log("hello shubham")   //"api function"  then  ""hello shubham""
// }

// call_api();


// function daata(id){
//     return new Promise((resolve,rejects)=>{
//         setTimeout(()=>{
//             console.log("data: ",id);
//             resolve("sucess");
//         },2000);
//     });
// }


// async function call_daata(){
//     await daata(1);
//     await daata(2);
//     await daata(3);
//     await daata(4);
//     await daata(5);
// }

// call_daata();  //data 1 to data 5