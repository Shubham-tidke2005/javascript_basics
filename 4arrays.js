let arr=["ram",2,54,2.2,true,"sham"]
console.log("all ele: ",arr)
console.log("length: ",arr.length)
console.log("first ele: ",arr[0])
console.log("type of arr: ",typeof(arr))   //object


//LOOPS ON ARRAY
console.log("Normal loop---------------------")
for(let i=0;i<arr.length;i++){
    console.log(arr[i]);
}

//for of loop(mostly used)
console.log("For of loop--------------------")
for(let val of arr){
    console.log(val);
}

//for in loop
console.log("For in loop--------------------")
for(let val in arr){
    console.log(arr[val]);
}



//PRACTICE PROBLEMS
//FIND AVG OF MARKS
let marks=[12,324,12,435,21]

let avg=0;
let sum=0;
for(let val of marks){
    sum+=val;
}avg=sum/marks.length;
console.log("avg: ",avg)


//GIVE THE ARRAY OF ITEMS APPLY 10% OF ON EACH ITEM AND RETURN SAME ARRY
let item=[250,645,300,900,50];
for(let i=0;i<item.length;i++){
    let off=item[i]/10;
    item[i]=item[i]-off;
}
console.log("discount on list: ",item)



//METHOD ON ARRAY
let mt=["dsf",23,34,21];

mt.push(20.30);
console.log("after push: ",mt);
let poop=mt.pop()
console.log(`after poping ${poop}: `,mt)
console.log("toString: ",mt.toString())


let a1=['a','d','g','e']
let a2=['e','d','p']
let a3=['r','v','p']

console.log("cancate: ",a1.concat(a2,a3));  //all element
a3.unshift(111);
console.log("unshift in a3: ",a3);    //adds element from front
let val3=a3.shift();
console.log("shift in a3: ",a3);      //removes element from front




let arrr=["dsf",23,34,21,'d','g','e'];
console.log("slice: ",arrr.slice(3,7));
//splice(st,rem,add)
arrr.splice(2,2,'s',"ooo");
console.log("after splice: ",arrr)