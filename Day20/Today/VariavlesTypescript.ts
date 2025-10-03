//variable:- variable is container which can store some amount of data/hold some data
//in the typesctipt variables classified with 3 keyword 1)var 2)const 3)let
//all 3 keyword have different functionality and behaviour 
//Each has different behaviours in terms of scope, value assignment, re-declaration, re-assignment, and hoisting.

//Scope
//Var:-functional scope:-variable declared with var are accesible anywhere inside the function
//can lead to unexpected behaviour because they are not limited to blocks (if, for, etc)
/*
function varScope()
{
if(true)
{
var msg="Hello world"
//console.log(msg)
}
console.log(msg)
}
varScope()
*/
/*
function letScope()
{
if(true)
{
let msg="Hello world"
console.log(msg)
}
//console.log(msg)
}
letScope()
*/

/*
function letScope()
{
if(true)
{
const msg="pie"
//console.log(msg)
}
console.log(msg)
}
letScope()
*/
/*
//2)Declaration/value assignment
var x;
x=20;
console.log(x)

let y;
y=30;
console.log(y)
//const z;
//z=60;

//3)Re-declaration
var m=20;
var m=30;
console.log(m)
let p=40;
//let p=30;

const q=2;
//const q=3;

//4)Re-initialization/Re-assignment
var k=20;
    k=30;
console.log(k)

var L=17;
    L=18;
console.log(L)

const O="Gold"
// O="Diamond"
*/
/*
//5) Hoisting  -before declaring and assigning the variable printing the variable 
console.log(b)
var b=5;
*/
/*
console.log(c)
let c=12;
*/

/*
console.log(d)
const d=12;
*/
