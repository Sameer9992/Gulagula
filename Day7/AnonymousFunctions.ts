/*
   An anonymous function is a function that does not have a name.
   Instead, it is assigned to a variable, which acts as its name.

   Syntax:

   let variable = function(parameters) 
   {
       // function body
   };

   variable(); // Calling the function
*/


//Example 1: Anonymous function
 let mes=function():string
 {
 return "Hello TypeScript";   
 }
 console.log(mes());

 //Example 2: Anonymous function with parameters and return type
 let multiply=function(x:number, y:number):number
 {
return (x*y);
 }
 console.log(multiply(5,6));

 //Example 3: Anonymous function with  Rest parameters - same type
 console.log("3: Named function with  Rest parameters ")
 let addNumber2=function(...num:number[])
 {
let i;
let sum:number=0;
for(i=0; i<num.length; i++)
{
sum=sum+num[i]
}
console.log(sum)
 }
addNumber2(1,2,3,4,5,6)

//Example 4: Anonymous function with  Rest parameters - multiple types
let multiple=function(...elements:(number| string)[]):number
{
return (elements.length)
}
console.log(multiple('sun','star',2,3,'earth'))
console.log(multiple(1,2,3))

// Example 5: Anonymous function with Optional Parameters
let display1=function(id:number,name:string,email?:string)
{
console.log("Id:",id)
console.log("Name:",name)
if(email!==undefined)
{
console.log("Email:",email)
}
}
display1(123,"jason","jason@gmail.com")

// Example 6: Named function with Default Parameters
console.log("Example 6: Named function with Default Parameters")

let calculationdiscount1=function(price:number,rate:number=0.03):void
{
    let discount=(price*rate)
    console.log("Discount Amount:",discount)
}
calculationdiscount1(1000,0.05)
calculationdiscount1(1000)