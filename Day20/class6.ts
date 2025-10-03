//While loop
//1. Write a program to calculate the sum of the first 10 natural numbers using a while loop.
console.log("1. Write a program to calculate the sum of the first 10 natural numbers using a while loop....")
let num7:number=1
let sum2:number=0
while(num7<=10)
{
sum2=sum2+num7
num1++
}
console.log(`${sum} sum of first 10 natural number`)

//2. Write a program to calculate the factorial of a given number using a while loop.
console.log("Write a program to calculate the factorial of a given number using a while loop.")
let num2:number=6
let ft:number=1
let i=num2;
while(i>=1)
{
ft=ft*i
i--
}
console.log(`${ft} is the factorial of`)

//3. Write a program to reverse a given number using a while loop.
console.log("Write a program to reverse a given number using a while loop........")
/*2345>0
++x    ++x=
1234
123
12
12
1
=5*10+4 =54*10+3=543*10+2=5432*10+1=54321
*/
let num3:number=2345;
let numReverse=0;
while(num3>0)
{
let digit=(num3%10) //get last number
numReverse=numReverse*10+digit //appended
num3=Math.floor(num3/10)   //remove last number
}
console.log(`${numReverse} is reverse number`)

//4. Write a program to check if a given number is a prime number using a while loop.
console.log("Write a program to check if a given number is a prime number using a while loop.....")
let num4:number=17;
let isprime:boolean=true
let k:number=2;
while(num4>k)
{
if(num4%k===0)
{
isprime=false  //not a prime number
break;
}
k++
}
if(isprime)
{
console.log(`${num4} is prime number`)
}

//5. Write a program to find the largest digit in a given number using a while loop.
console.log("5. Write a program to find the largest digit in a given number using a while loop...")

let num5:number=45978321;
let largestDigit=0;
while(num5>0)
{
let digit:number=(num5%10)
if(digit>largestDigit)
{
largestDigit=digit //update latest value with largest digit
}
num5=Math.floor(num5/10)  //removed last digit
}
console.log(`${largestDigit} is larget digit`)
//6. Write a program to check if a given number is a palindrome using a while loop.
console.log("6. Write a program to check if a given number is a palindrome using a while loop....")
let Pnum:number=1213;
let originalNum = Pnum; //saved 121
let rNumber=0
while(Pnum>0)
{
let digit=(Pnum%10) //get lastest digit
rNumber=rNumber*10 + digit //append
Pnum=Math.floor(Pnum/10)
}
if(originalNum === rNumber)
{
console.log(`${originalNum} is palidrone`)
}
else
{
console.log(`${originalNum} is not palidrone`)    
}

//Do-while loop
//7. Write a program to print numbers from 1 to 10 using a do-while loop.
console.log ("7. Write a program to print numbers from 1 to 10 using a do-while loop.")
let num6:number=1
do
{
console.log(num6)
num6++
}while(num6<=10)

//8. Write a Java program that performs basic arithmetic operations (addition, subtraction,
//multiplication, and division) using a do-while loop until the user chooses to exit.
console.log("basic arithmetic operations (addition, subtraction,multiplication, and division) using a do-while loop until the user chooses to exit......")

let userChoice: string;
let num8: number;
let num9: number;
let result: number;
let operation: string;

do {
    // Taking user input (mocked here since TypeScript doesn't support prompt directly)
    num1 = 10; // Example value
    num2 = 5;  // Example value
    operation = "+"; // Example operation (can be "+", "-", "*", "/")

    switch (operation) {
        case "+":
            result = num1 + num2;
            console.log(`${num1} + ${num2} = ${result}`);
            break;
        case "-":
            result = num1 - num2;
            console.log(`${num1} - ${num2} = ${result}`);
            break;
        case "*":
            result = num1 * num2;
            console.log(`${num1} * ${num2} = ${result}`);
            break;
        case "/":
            if (num2 !== 0) {
                result = num1 / num2;
                console.log(`${num1} / ${num2} = ${result}`);
            } else {
                console.log("Division by zero is not allowed.");
            }
            break;
        default:
            console.log("Invalid operation.");
    }

    // Mock user choice (replace with actual input handling in a real app)
    userChoice = "n"; // "y" to continue, "n" to exit

} while (userChoice === "y");

//For loop
//9. Print Multiples of 5 from 5 to 50
console.log("Print Multiples of 5 from 5 to 50")
let num:number=50
let i1:number=5;
for(i=5; i<=50; i +=5)
{
console.log(i)
}

//10. Print Prime Numbers between 1 and 50
console.log("10. Print Prime Numbers between 1 and 50......")
let primeNumber:number=50;
for(let m=2; m<=primeNumber; m++)
{
let isprime:boolean=true;
for(let n=2; n<m; n++)
{
if(m%n===0)
{
isprime=false  //not prime number
break; 
}
}
console.log(`${m}`)
}

//11. Print Sum of Even Numbers between 1 and 20
console.log("11. Print Sum of Even Numbers between 1 and 20.....")
let n2:number=20;
let sum1=0;
let j:number=1;
for(j=1; j<=n2; j++)
{
if(j%2===0)
{
sum1=sum1+j
}
}
console.log(sum1)

//12. Print Sum of Odd Numbers between 1 and 20
console.log("Print Sum of Odd Numbers between 1 and 20.....")
let n3:number=20;
let sum4=0;
let j1:number=1;
for(j1=1; j1<=n3; j1++)
{
if(j1%2!==0)
{
sum4=sum4+j1
}
}
console.log(sum4)

/*
// 11. Print Sum of Even Numbers between 1 and 20
let sumEven: number = 0;
for (let i: number = 2; i <= 20; i += 2) {
    sumEven += i;
}
console.log(sumEven);

// 12. Print Sum of Odd Numbers between 1 and 20
let sumOdd: number = 0;
for (let i: number = 1; i <= 20; i += 2) {
    sumOdd += i;
}
console.log(sumOdd);
*/

//13. Print Table of 7
console.log("13. Print Table of 7")
let iT:number=10;
for(let iT:number=7; iT<=70; iT +=7)
{
console.log(`${iT}`)
}

//14. Print Numbers Divisible by 3 and 5 from 1 to 100
console.log("14. Print Numbers Divisible by 3 and 5 from 1 to 100....")
let nd:number=100;
for(let i=1; i<=nd; i++)
{
if(i%3===0 && i%5===0)
{
console.log(i)
}
}

//15. Count Number of Digits in a Number
console.log("15. Count Number of Digits in a Number")
let n4:number=1234;
let cnt:number=0;
for(let n:number=n4; n>0; n=Math.floor(n/10))
{
cnt=cnt+1
}
console.log(cnt)
//16. Find Sum of Digits in a Number
console.log("16. Find Sum of Digits in a Number")
let dn:number=1234567;
let sum5:number=0;
for(let n:number=dn; n>0; n=Math.floor(n/10))
{
let digit=(n%10)
sum5=sum5+digit
}
console.log("Sum of digits is:", sum5)

//17. Print Multiples of 7 between 1 and 100
console.log("17. Print Multiples of 7 between 1 and 100")
let nM:number=100;
for(let i:number=1; i<=nM; i++ )
{
if(i%7===0)
{
console.log("Multiples of 7 is:",i)
}
}

//18. Calculate the sum of all even numbers from 1 to N.
console.log("sum of all even numbers from 1 to N.")
let N1:number=30;
let sumofeven=0;
for(let i=1; i<=N1; i++)
{
if(i%2===0)
{
sumofeven=sumofeven+i
}
}
console.log("sumofeven from 1 to N1:",sumofeven)

//Continue
//19. Write a program to print the odd numbers from 1 to 20 using a for loop. Use the continue statement to skip even numbers.
let oddNumber:number=20;
for(let i=1; i<=20; i++)
{
if(i%2===0)
{
continue;
}
console.log("print the odd numbers from 1 to 20:",i)
}

//20. Write a program to print numbers from 1 to 30, but skip numbers that are multiples of 5. Use the continue statement within a while loop.
let sNumber:number=30;
let i8=1;
while(i8<=30)
{
if(i8%5===0)
{
i8++
continue;
}
console.log(i8)
i8++
}

//Break
//21. Write a program to find and print the first even number between 1 and 10 using a for loop. Use the break statement to exit the loop as soon as you find the first even number.
console.log("rint the first even number between 1 and 10....")
let firsteven:number=10;
for(let i=1; i<=10; i++)
{
if(i%2===0)
{
console.log("firsteven number is:",i)
break;
}
}

//22. Write a program to print numbers from 1 to 30. Stop printing and exit the loop when you find a number greater than 15. Use the break statement within a for loop.
let e1:number=30;
for(let i=1; i<=30; i++)
{
if(i>15)
{
break;
}
console.log(i)
}

