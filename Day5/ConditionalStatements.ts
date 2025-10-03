//if condition
/* 
if(condition)
{
//statement
}
*/

//Example1:if age is greater than or equal to 18, the message "you are eligible to volte" will be printed

/*let age:number=30

if(age>=18)
{
    console.log("you are eligible to volte");
}

*/
//if else condition
/* 
if()
{
//statements
}
else
{
statements;
}
*/
//Example 2: if num is divisible by 2, it is even; otherwise, it is odd

/*
let num1:number=19

if(num1%2==0)
{
console.log(`${num1} even number`);
}
else
{
console.log(`${num1} odd number`);
}
*/

//Nested if else 

/* 
if(condition)
{
statements;
}
else if(condition 2)
{
statements;
{
else if(condition 3)
}
statements
}
else
{
statements
}
*/

//Example:-Depending on the marks, display appripriate grade
/*
marks>90 Grade A
marks>80  Grdae B
marks>70   Grade c
*/
/*let marks:number=110

if(marks>=90 && marks<=100) //condition 1
{
console.log("Grade A")
}
else if(marks>=75 && marks<90) //condition 2
{
console.log("Grade B")
}
else if (marks>=60 && marks<75) //condition 3
{
console.log("Grdae C")
}
else
{
    console.log("Grade D")
}
*/

//Browser selection

/*
let Browser:String="firefox";
if(Browser==="chrome")
{
    console.log("browser is chrome")
}
else if(Browser==="firefox")
{
    console.log("browser is firefox")
}
else if(Browser==="safari")
{
    console.log("browser is safari")
}
else
{
    console.log("browser is default")
}
*/
//switch (Expression)
/* 
{
case value 1: statements;
               break
case value 2: statements;
               break
case value 3: statements;
               break 
default      :statement                             
}
 */

//Example5: Depending on value of day, print correspoding day of the week.

let day:number=1 
switch(day)
{
    case 1:
        console.log("Monday")
                    break
    case 2:
    console.log("Tuesday")
                  break
    case 3:
        console.log("Wednesday")
                     break
    case 4:
        console.log("Thrusday")
                    break
    case 5:
        console.log("Friday")
                    break
    case 6:            
        console.log("saturday")
                    break
    case 7:
        console.log("Sunday")  
                    break
        default : console.log("Invali Day of week")


}

//Example6:The switch statement can also include an expresion

/*
let x:number=8, y:number=5;

switch(x-y)
{
case 0: console.log("Result is zero")
break
case 2: console.log("Result is five")
break
case 10: console.log("Result is ten")
break
case 15: console.log("Result is Fifteen")
break


}
*/