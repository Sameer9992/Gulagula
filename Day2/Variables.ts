//Varaibles: It is container which can hold/store some data

// var, let, const

//syntax: Keyword variableName:data type(optional)=value
// Ex:    var age:number=30;  //with data type
// Ex:     var age=30;        //without data type

/*var age=30;
console.log(age);
*/

/* var age=30
console.log("age");   //It is considering as string that reason it will be print code
 */


//var vs let vs const
//--------------------------
/* 
1)Scope
2)Declaration/value assignment
3)Re-declaration
4)Re-initialization/Re-assignment
5)Hoisting
 */

// Var-We do not use this in modern JS/TS. Avoid var because it has function scope and can lead to unexpected behaviour
// let-Use let when you need a variable that can change
//const-Use condt when the variable value should no change

// Scope-Accessible area(Functional(var) scope & Block scope(let, const))

// Example1: var (Functional scope)

/*function varScope()
{
    if(true)
    {
        var msg="Hello World"
        // console.log(msg);
    }
    console.log(msg);
}
varScope();
*/

// Example2: Block Scope(let & const)

/* function blockScope()
{
    if(true)
    {
        let msg="Hello World"
        const greet="Hello const"
        console.log(msg);
        console.log(greet);
        
    }
    //console.log(msg); //cannot access outside the block
    //console.log(greet); //cannot access outside the block
    
   
}
blockScope();

*/

//Example3:-
/*
function ScopeDiff()
{
    if(true)
    {
        var num1=10;
        let num2=20;
        const num3=30;
        console.log(num1);
        console.log(num2);
        console.log(num3);
    }
        console.log(num1); //var is functional scope, we can access
        console.log(num2); //let is block scope not able to access due to the outside the block
        console.log(num3); //const is block scope not able to access due to the outside the block
}
ScopeDiff()
*/
//2) Declaration/Value Assignment
//Example1:- Var -can we declared without initilization
/*
var x;   //Declaration
console.log(x); 
x=10;    //initialization
console.log(x);
*/

//Example2: let -can we declared without initilization
/*
let y;  //Declaration
console.log(y);
y=10;   //initilization
console.log(y);
/*

//Example3: const -cann't declared withot initilazation and getting transformer error
//const z; incorrect (compile time error)
/*const z=10;
console.log(z);
*/

//3) Re-declaration
//var- allows the Re-Declaration
//let & const - not allows the Re-Declaration

//Example 1: var allowes the re-declaration
/*
var city="Mumbai";
var city="Chennai"  //it allows the re-declaration 
console.log(city);
*/

//Example2: let- not allows the re-declaration

/*
let country="India";
let country="America";
console.log(country);
*/


//Example3:const-not allows the re-declaration

/*
const planet="Earth"
const planet="Mars"
console.log(planet);
*/
//4) Re-initialization /Re-assignment
//var & let -Re-assignment allowed
//const -Re-assignment not allowed
/*
var age=25;
age=30;  //Re-intialization(Allowed)
console.log(age)
*/

//let-Re-initilization
/*
let age=30;  
 age=35;   //Re-initilization (Allowed)
console.log(age)
*/

//const -//Re-initilization (not Allowed)
/*
const age=25
age=30;
console.log(age);
*/

//5) Hoisting  -before declaring and assigning the variable printing the variable 

/*
console.log(a); //undefined
var a=10;
//console.log(a);
*/

//Let- cannot access before initilization
//console.log(a)  //cannot access before initilization
/*
let a=10;
console.log(a);
*/

//const-cannot access before initilization

// 
// console.log(a);
const a=10;
console.log(a);












