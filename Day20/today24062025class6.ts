//While loop
//1. Write a program to calculate the sum of the first 10 natural numbers using a while loop.
console.log("1. Write a program to calculate the sum of the first 10 natural numbers using a while loop.")
let n:number=6;
let i:number=1
let sum:number=0;
while(i<=n)
{
sum =sum+i;
i++
}
console.log("Sum of nutural number:",`${sum}`)

//for loop
console.log("sum of natural number")
let n1:number=6;
let sum1:number=0;
for(let i=1; i<=n1; i++)
{
sum1=sum1+i
}
console.log("sum of natural no:",`${sum1}`)

//2. Write a program to calculate the factorial of a given number using a while loop.
/*console.log("calculate the factorial of a given number")
let factorialNumber:number=5;
let ft=1;
while(1<factorialNumber)
{
ft=ft*factorialNumber
factorialNumber--
}
console.log(`${ft}`)
*/
//for loop
console.log("")
let n2:number=5;
let factorial=1;
for(let i=n2; i>=1; i--)
{
factorial=factorial*i
}
console.log(factorial)

//3. Write a program to reverse a given number using a while loop.
console.log("Write a program to reverse a given number using a while loop")
let num:number=12345;
let reverse=0;
while(num>0)
{
let digit=num%10 //get last digit
reverse=reverse*10+digit;
num=Math.floor(num/10)
}
console.log("revrse number is:",reverse)

//using for loop
console.log("Write a program to reverse a given number using a for loop")
let num1:number=12345;
let reverse1=0;
for(; num1>0; num1=Math.floor(num1/10))
{
let digit=num1%10; //get last digit
reverse1=reverse1*10+digit;
}
console.log("revrse number is:",reverse1)

//4. Write a program to check if a given number is a prime number using a while loop.
/*
console.log("Write a program to check if a given number is a prime number using a while loop.")
let N:number=11;
let i2=2
let isprime:boolean=true
while(N>i2)
{
if(N%i2===0)
{
isprime=false  //not prime number
break;
}
i2++
}
if(isprime)
{
console.log(N)
}
*/
//5. Write a program to find the largest digit in a given number using a while loop.
/*
console.log("Write a program to find the largest digit in a given number using a while loop.")
let lN:number=14568234;
let checkLagestdigit=0;
while(lN>0)
{
let digit=lN%10;
if(digit>checkLagestdigit)
{
checkLagestdigit=digit
}
lN=Math.floor(lN/10)
}
console.log(checkLagestdigit)
*/

//using for loop
console.log("Write a program to find the largest digit in a given number using a while loop.")
let lN1:number=145689234;
let checkLagestdigit1=0;
for(; lN1>0; lN1=Math.floor(lN1/10))
{
let digit=(lN1%10);
if(digit>checkLagestdigit1)
{
checkLagestdigit1=digit
}
}
console.log(checkLagestdigit1)

//6. Write a program to check if a given number is a palindrome using a while loop.
/*
console.log("6. Write a program to check if a given number is a palindrome using a while loop.")
let nP:number=12321;
let originalNumber=nP;
let checkPalidrome=0
while(nP>0)
{
let digit=nP%10;
checkPalidrome=checkPalidrome*10+digit
nP=Math.floor(nP/10)
}
if(checkPalidrome===originalNumber)
{
console.log(" number is palidrome:",checkPalidrome)
}
*/

//using for loop
console.log("6. Write a program to check if a given number is a palindrome using a for loop.")
let nP1:number=12321;
let originalNumber1=nP1;
let checkPalidrome1=0
for(; nP1>0; nP1=Math.floor(nP1/10) )
{
let digit=nP1%10;
checkPalidrome1=checkPalidrome1*10+digit
}
if(checkPalidrome1===originalNumber1)
{
console.log(" number is palidrome:",checkPalidrome1)
}

//Do-while loop
//7. Write a program to print numbers from 1 to 10 using a do-while loop.
console.log("7. Write a program to print numbers from 1 to 10 using a do-while loop.")
let n5:number=1;
do
{
console.log(n5)
n5++
}while(n5<=10)



//For loop

//10. Print Prime Numbers between 1 and 50
console.log("10. Print Prime Numbers between 1 and 50")
let PrimeNumber:number=50;
for(let i=2; i<=50; i++)
{
let isprime:boolean=true
for(let j=2; j<i; j++)
{
if(i%j===0)
{
isprime=false  //not prime number
break;
}
}
if(isprime)
{
console.log(i)
}
}

//11. Print Sum of Even Numbers between 1 and 20
console.log("Print Sum of Even Numbers between 1 and 20.....")
let evenNumber:number=20
for(let i=2; i<=20; i +=2)
{
console.log("Even number is:",`${i}`)
}

//12. Print Sum of Odd Numbers between 1 and 20
console.log("12. Print Sum of Odd Numbers between 1 and 20")
let oddNumber:number=20;
for(let i=1; i<=20; i +=2)
{
console.log("Odd number is:",`${i}`)
}

//13. Print Table of 7
/*
console.log("13. Print Table of 7....")
let table:number=70;
for(let i=7; i<=70; i +=7)
{
console.log("print table:", `${i}`)
}
*/
console.log("13. Print Table of 7....");

let table: number = 70;

for (let i = 1; i <= 10; i++) {
  console.log(`7 x ${i} = ${7 * i}`);
}

//14. Print Numbers Divisible by 3 and 5 from 1 to 100
console.log("Print Numbers Divisible by 3 and 5 from 1 to 100")
let divisibleNumber:number=100;
for(i=i; i<=divisibleNumber; i++)
{
if(i%3===0 && i%5===0)
{
console.log("Divisible both the number is:",`${i}`)
}
}

//15. Count Number of Digits in a Number
let digitNumber:number=12345;
let Count:number=0;
for(; digitNumber>0; digitNumber=Math.floor(digitNumber/10))
{
Count++
}
console.log(Count)

//16. Find Sum of Digits in a Number
console.log("Find Sum of Digits in a Number")
let dNum:number=1234567;
let dsum1:number=0;
for(; dNum>0; dNum=Math.floor(dNum/10))
{
let digitNumber=(dNum%10);
dsum1=dsum1+digitNumber;
}
console.log("Sum of digit is:",`${dsum1}`)
//17. Print Multiples of 7 between 1 and 100
let mNumber:number=100;
for(let i=1; i<=mNumber; i++)
{
if(i%7===0)
{
console.log("multiple of number 7 is:",`${i}`)
}
}

//18. Calculate the sum of all even numbers from 1 to N.
let N:number=50;
for(let i=2; i<=N; i +=2)
{
console.log("even number is:",`${i}`)
}

//Continue
//19. Write a program to print the odd numbers from 1 to 20 using a for loop. Use the continue statement to skip even numbers.
let cnumber:number=20;
for(i=1; i<=20; i++)
{
if(i%2===0)
{
continue
}
console.log("print odd number and skip even:",`${i}`)
}

//20. Write a program to print numbers from 1 to 30, but skip numbers that are multiples of 5. Use the continue statement within a while loop.
let m5Number:number=30;
let im:number=1
while(m5Number>im)
{
im++
if(im%5===0)
{
continue
}
console.log("skip number multiple of of 5 and print rest:",`${im}`)
}

//Break
//21. Write a program to find and print the first even number between 1 and 10 using a for loop. Use the break statement to exit the loop as soon as you find the first even number.
console.log("print the first even number between 1 and 10 using a for loop")
let efeven:number=10;
for(i=2; i<=10; i++)
{
if(i%2===0)
{
console.log("first even number:",`${i}`)
break;
}
}

//22. Write a program to print numbers from 1 to 30. Stop printing and exit the loop when you find a number greater than 15. Use the break statement within a for loop.
let i30:number=30;
for(let i=1; i<=i30; i++)
{
if(i>15)
{
console.log("greater then 15 then stop:",`${i}`)
break;
}
}