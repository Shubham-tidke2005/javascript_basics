console.log("hello world");
console.log('hellooooo');


//variables
name="shubham";
age=20;
marks=35.35;
isFollow=true;  //camelcase
var1=null;
var2=undefined;

name=33;   //changes the name (dynaicaly typed)

console.log(name,age,marks,isFollow,var1,var2);


//valid variable names
$var=2;
_var=3;
varr=4;
var123$_=7;



//var,let,const

//var-we can change val as well as re declare it(global scope)
var val=4;
val=5;
console.log("val 1st: ",val);
var val="shubham";
console.log("val 2nd: ",val);


//let-we can only change val (local scope(block{}))
let vall=2;
vall='ram';
console.log("let :",vall);

//const-permanat value(local scope(block{}))
const valll=5;
//valll=3;---> this will give error
console.log("const: ",valll)


console.log("-------------------------------------")
//PRIMITIVE DATATYPES IN JS
//variables
name="shubham";
console.log(typeof(name));
age=20;
console.log(typeof(age));
marks=35.35;
console.log(typeof(marks));
isFollow=true;  //camelcase
console.log(typeof(isFollow));
var1=null;
console.log(typeof(var1));
var2=undefined;
console.log(typeof(var2));


console.log("-------------------------")
//NON PRIMPTIVE(not build in)
const student={
    name:"shubham",
    roll:50,
    age:20.22,
    isFollow:true
}


student['roll']+=1;
console.log(student['name']);
console.log(student['roll']);


//excercise

const product={
    productName:"pen",
    peice:200,
    offerPercent:5,
    ratind:3
}

console.log(typeof(product))
console.log(typeof(product["productName"]))