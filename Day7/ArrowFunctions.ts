// Arrow Functions/Lamda Function

/* Lambda refers to anonymous functions in programming. 
   Lambda functions are a concise mechanism to represent anonymous functions. 
   These functions are also called as Arrow functions.


  There are 3 parts to a Lambda function.

  1.Parameters − A function may optionally have parameters
  2.The fat arrow notation/lambda notation (=>) − It is also called as the "goes to operator"
  3.Statements − represent the functions instruction set

  Syntax:

    let variable = (parameters) => 
    {
        // block of code
    }

    variable();

*/
// Example 1: Arrow Function with No Parameters and No Return Type
let greet=():void=>
{
console.log("Hello Typescript")
};
greet();

// Example 2: Arrow Function with Parameters and a Return Type
let add=(x:number,y:number):number =>
{
    return(x+y)
}
console.log(add(10,30))

// Example 3: Arrow Function with Implicit Return
console.log("Example 3: Arrow Function with Implicit Return")
let add1=(x:number,y:number):number=>x+y;
let multiply1=(a:number, b:number):number=>a*b;
console.log(add(30,40));
console.log(multiply1(20,30));

// Example 4: Arrow Function with Optional Parameters
console.log("Example 4: Arrow Function with Optional Parameters")
let display2=(id:number, name:string, email?:string):void=>
{
console.log("Id:",id);
console.log("Name:",name);
if(email!==undefined)
{
console.log("Email:",email)
}

}
display2(786,'John')

// Example 5: Arrow Function with Default Parameters
console.log("Example 5: Arrow Function with Default Parameters")
let calculationdiscount2=(price:number=100, rate:number=0.5)=>
{
    let discount=(price*rate)
    console.log(discount)
}
//calculationdiscount2(1000,2);
calculationdiscount2();

// Example 6: Arrow Function with Rest Parameters
let addNumber=(...num:number[])=>
{
    let i;
    let sum=0;
    for(i=0; i<num.length; i++)
    {
    sum=sum+num[i]
    }
    console.log(sum)
}
addNumber(10,20,30)

// Example 7: Arrow Function with Rest Parameters
let findElements=(...elements:(number | string)[]):number =>
{
    return elements.length;
}

console.log(findElements(3,"john",2,1,"scott")); //5
console.log(findElements(10,20,30,40,50,60,70)); //7
console.log(findElements("abc","xyz")); //2


// Example 8: Arrow Function with Rest Parameters

let multiply=(...num2:number[])=>
{
    let i;
    let mul=1;
    for(i=0; i<num2.length; i++ ) //0/1/2
    {
    mul=mul*num2[i] 
    }
    console.log(mul)
}
multiply(2,3,4)
