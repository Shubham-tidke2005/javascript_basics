//LOOPS AND STRING

//FOR LOOP
for(let i=1;i<=5;i++){             //i has local scope
   console.log("i: ",i," shubham");
}

//sum of n number
let sum=0;
for(let i=1;i<=55;i++){
    sum+=i;
}console.log("sum of n number: ",sum);


//WHILE LOOP
console.log("while loop")
let i=1;
while(i<=5){
    console.log("i: ",i," shubham");
    i++;
}


//DO WHILE LOOP
console.log("do while loop")
let d=10;
do{
    console.log("executes ones definetly");
}while(d<=5);



//FOR OF LOOP ---> gen used for traversing string and array
console.log("for of loop")
let str1="SHUBHAM TIDKE"
for(let val of str1){
    console.log(val);
}


//FOR IN LOOP --->used for traversing array and objects
console.log("for IN loop")
let obbj={
    name:"shubham",
    age:20,
    marks:20.22,
    isFollow:false
}
for(let key in obbj){
    console.log("key: ",key,"val: ",obbj[key]);
}



//PRACTICE PROBLEMS
//print all even numbers from 0 to 100
for(let i=0;i<=100;i++){
    if(i%2==0){
        console.log("num: ",i);
    }
}

/*
//number guessing game
const gs=22;
let userInp=prompt("enter the number");
while(userInp!=gs){
    userInp=prompt("enter the number again: ");
}console.log("your guess is right: ",userInp);
*/ 




//STRING IN JAVASCRIPT
let str="Shubham ram sham";
console.log(str);
console.log("length: ",str.length);
console.log("str[0]: ",str[0]);

//TEMPLATE LITERALS----->way to have embedded exp in string
let a=8;
let b=5;
console.log(`sum of a+b is: ${a+b}`);

const rr={
    name:"shubham",
    age:20,
    marks:40.22
}
let temstr=`MY name is ${rr.name} and age is ${rr.age}`;   //TEMPLATE LITERALS(special type of string)
console.log(temstr);

console.log("dndsf \n djaks djfka \t aesijf");


//METHODS OF STRING IN JS--->REMB STRING ARE IMMUTABLE IN JS
let strr=" Shubham ram    sham ";
let str2="radha"
console.log(strr.charAt(1));
console.log(strr.toLowerCase());   //shubham ram sham
console.log(strr.toUpperCase());   //SHUBHAM RAM SHAM
console.log(str.trim())

console.log(strr.slice(3,9));
console.log(strr.concat(str2));
console.log(strr.replace("hu","du"));




//PRACTICE PROBLEMS
let username="shubham";
let savedusName="@"+username+username.length;
console.log(savedusName);