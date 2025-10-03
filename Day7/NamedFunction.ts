// Named Function: A function that is declared with a name
/* syntax
function functionName(parameter):returnType{
//block of code
}
functionName();  // calling the function/invoking the function

*/

// Example 1: Named Function with no parameters and no return type
function display():void
{
    console.log("welcome to typescript");
}

display();  //calling function

// Example 2: Named function with parameters and return type
 function addNumbers(x:number, y:number):number
 {
    return(x+y);
 }
console.log(addNumbers(2,4));
//console.log(addNumbers(2,4,5)); // Compiler Error: Expected 2 arguments, but got 3.
//console.log(addNumbers(2)); //Compiler Error: Expected 2 arguments, but got 1.

//Example 3: Named function with  Rest parameters - same type
// Rest parameters dont restrict the number of values that you can pass to a function. 
function addNumbers1(...num:number[])
{
    let i;
    let sum1:number=0;
    for(i=0; i<num.length; i++)
    {
    sum1=sum1+num[i]
    }
    console.log(sum1)
}
addNumbers1(1,2,3,4,5);
addNumbers1(1,2,3,4,5,6,7,8);
addNumbers1(1,2,3,4,5,6,7,8,9)

////Example 4: Named function with  Rest parameters - multiple types
function findelements(...elements:(number | string)[]):number
{
return elements.length;
}
console.log(findelements('John',1, 'Budh',3, 'Saranam', 'Gachhami'))


// Example 5: Named function with Optional Parameters
function displayDetails(id:number, name:string, emalid?:string):void
{
   console.log("ID:",id);
   console.log("Name:",name);
   if(emalid!==undefined)
   {
    console.log("EmailId:",emalid)
   }
    
   //console.log("Emailid:",)
}
displayDetails(123,"John","john1@gmail.com");

// Example 6: Named function with Default Parameters
function calculationdiscount(price:number,rate:number=0.50):void
{
let discount:number=price*rate;
console.log("Discount Amount:",discount)
}
calculationdiscount(1000,0.30);
calculationdiscount(1000);
