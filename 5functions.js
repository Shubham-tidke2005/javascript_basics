//FUNCTIONS--(BLOCK OF CODE WHICH PERFORMS THE SPECIFIC TASKKK)
//METHODS----(SIMILAR TO FUCTION BUT USED WITH OBJ DEFINED INSIDE THE CLASSSS)

function hello(){
    console.log("---hello shubham---")
}
hello()

//parametize function
console.log("---PARAMETRIZE FUNC---")
function para(m){
    for(let i=1;i<=m;i++){
        console.log("---hello shubham---")
    }
}
para(5);


//sum of no.
function summ(a,b){
    //a,b have local scope
    return a+b;
}
console.log("sum: ",summ(9,9));

//using arrow function sum
let sum=(a,b)=>{
    return a+b;
}
console.log("sum: ",sum(9,8));

//arrow function multi
let multi=(a,b,c)=>{
    return a*b*c;
}
console.log("multi: ",multi(4,4,4))


//FUNCTION TO COUNT VOWELS IN STRING
let vowel=(str)=>{
    let strLower=str.toLowerCase();
    let count=0;
    for(let val of strLower){
        if(val=='a' || val=='e' || val=='i' || val=='o' || val=='u'){
            count++;
        }
    }return count;
}

console.log("cnt vowels: ",vowel("Shubham Tidke"))


//HIGHER ORDER FUNCTION ARE FUNCTIONS WHICH TAKE (FUNCTION AS PARAMETER OR RETURNS FUNCTION)

//forEach method
arr=[1,2,3,4,5];

console.log("forEach method");
arr.forEach((val,idx,ar)=>{
    console.log(val,idx,ar);
})

citiy=["pune","mumbai","delhi","bengluru"]
citiy.forEach((val)=>{
    console.log(val.toUpperCase());
})


//PRACTICE 
//PRINT SQR OF EACH NUMBER USING FOREACH LOOP
let ar=[1,2,3,4,5,6,7];
ar.forEach((val)=>{
    console.log(val,":",val*val);
})


//MAP
//it basically creates the new array of result and return its
let cube=ar.map((val)=>{
    return val*val*val;
})
console.log("cube: ",cube);

//FILTER 
//it basically filters values form array and returns the new array
let evenarr=ar.filter((val)=>{
    return val%2==0;
})
console.log("even array after filter: ",evenarr);


//REDUCE
//use to perform some specific oprations
let arrr=[1,2,3,5,6,7,8]
let sm=arrr.reduce((sumval,movinp)=>{              //alway first arg gets updated
    return sumval+movinp;
})
console.log("sum of all using reduce: ",sm);

//check greater val in arr
let gt=arrr.reduce((fisval,movinp)=>{              //alway first arg gets updated
    return (fisval>movinp)?fisval:movinp;
})
console.log("gretest val: ",gt)



//PRACTICE QUE
//Q1 give array of marks filter student with 90>
mark=[23,90,99,12,34,77,88,95];
let marksG90=mark.filter((val)=>{
    return val>=90;
})
console.log("marks grater than 90: ",marksG90);


//Q2 given the n numbers calculate create array and caluculate sum and product
const n=9;
let arr9=[]
for(let i=0;i<n;i++){
    arr9[i]=i+1;
}

let sumarr9=arr9.reduce((fis,mov)=>{
    return fis+mov;
})
let proarr9=arr9.reduce((fis,mov)=>{
    return fis*mov;
})

console.log("sum: ",sumarr9,"product: ",proarr9);