//COMENTS

//THIS IS SINGLE LINE COMMENT
/* THIS IS MULTILINE COMMENT */



//OPERATORS
let a=9;
let b=3;
//a and b are oprands
console.log("add: ",a+b);
console.log("sub: ",a-b);
console.log("div: ",a/b);
console.log("multi: ",a*b);
console.log("expo: ",a**b);
console.log("rem: ",a%b);

//UNARY OPERATORS
let u=5;
console.log("5++: ",u++); //5
console.log("++6: ",++u); //7


//asingment op
let as=5;
console.log("as+=2: ",as+=2);
console.log("as-=1: ",as-=1);
console.log("as*=2: ",as*=2);
console.log("as/=2: ",as/=2);


//COMPARISON OP
const ca=5;
const cb=4;
console.log("a==b: ",a==b);     //5='5'
console.log("a===b: ",a===b);   //also check type
console.log("a!=b: ",a!=b);
console.log("a!=b: ",a!==b);    //also check type
console.log("a>=b: ",a>=b);
console.log("a<b: ",a<b);


//LOGICAL OP
let cd1=true;
let cd2=false;
console.log("cd1 && cd2: ",cd1 && cd2);
console.log("cd1 || cd2: ",cd1 || cd2);
console.log("!cd1: ",!cd1);
console.log("a===b: ",!(5==='5'));



//CONDITIONAL ST
let age=19;
if(age===18){
    console.log("wait for one day");
}else if(age>18){
    console.log("you can vote");
}else{
    console.log("not elig");
}



//TERNARY Op
age=18;
console.log(age>=18?"drive":"cant drive");



//EXERCISE

/*
//check if number is divisible by 5 or not
//use browser to see output using html
let num=prompt("enter the num: ");
if(num%5===0){
    console.log("divisible by 5");
}else{
    console.log("not divisible by 5");
}
*/ 

//CHECK GRADES FROM SOCRE
let sco=99;
if(sco>=80){
    console.log("GRADE OT");
}else if(sco>=60){
    console.log("GRADE A");
}else if(sco>=40){
    console.log("GRADE B");
}else{
    console.log("FAIL");
}