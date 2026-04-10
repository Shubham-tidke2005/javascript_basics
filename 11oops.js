let stud={
    name:"shubham",
    marks:100.99,
    printMarks:function(){
        console.log(this.marks);
    }
}

//stud will have inbuild functions in stud(inherits prototype)


//functions in object
// let obfun={
//     func1(){
//         console.log("hello")
//     },

//     func2:function(){
//         console.log("2nd func")
//     }
// }

// const karanArjun={
//     salary:1000
// }

// karanArjun.__proto__=obfun;


// let obfun={
//     func1(){
//         console.log("func of obfun")
//     }
// }

// const karanArjun={
//     salary:1000,
//     func2(){
//         console.log("func of karanAj")  //this will execute
//     }
// }

// karanArjun.__proto__=obfun;   //similar to inheritance
// karanArjun.func1();            //func of obfun
// karanArjun.func2();            //func of karanAj




//------------------------------------oop-----------------------

// class car{
//     constructor(speed,miledge){
//         console.log("i am constructor");
//         this.speed=speed;
//         this.miledge=miledge;
//     }
//      start() {
//         console.log("car started");
//     }
//     stop() {
//         console.log("car stoped");
//     }

//     setBrand(brand){
//         this.brand=brand;
//     }

//     display(){
//         console.log("brand: ",this.brand);
//         console.log("speed: ",this.speed);
//         console.log("mil: ",this.miledge);
//     }
// }
// let fortuner=new car(500,40);
// fortuner.setBrand("fortu");
// fortuner.display();
// let swift=new car();  
// swift.display();   //default undefined


// //inheritance
// class school{
//     show(){
//         console.log("i am school");
//     }
// }

// class classRoom extends school{
//     showc(){
//         console.log("i am classroom");
//     }
// }

// class staffRoom extends school{
//     shows(){
//         console.log("i am staffRoom");
//     }
// }

// let room1=new classRoom();
// room1.show();   //school


// //super key word
// class movies{
//     constructor(mov){
//         console.log("constructor of movies ",mov);
//     }

//     typeem(){
//         console.log("all movies");
//     }
// }

// class actionMovies extends movies{
//     constructor(mov,act){
//         super(mov);  //first transfer controll to movies(parent invoke first)
//         console.log("constructor of actionMovies ",act);
//     }

//     typeea(){
//         super.typeem();  //transfer controll to parent class
//         console.log("action movies");
//     }
// }

// let actt=new actionMovies("movvvvie","acccctionnn");
// console.log("-------------------------------------");
// actt.typeea();



// //practice question 1
// //take name,email and display them
// class info{
//     constructor(name,email){
//         this.name=name;
//         this.email=email;
//     }

//     display(){
//         console.log("name is: ",this.name);
//         console.log("email is: ",this.email);
//     }
// }

// let obj=new info("shubham","shub@gmail.com");
// console.log("outside: ",obj.name);
// obj.display()



// //Try-catch
// console.log("----------------try-catch---------------");
// let listt=[1,2,3,4,5];
// try{
//     console.log(list[-11]);
// }catch(err){
//     console.log("error is: ",err)  //ReferenceError
// }