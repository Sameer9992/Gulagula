// check 30 is prime number or not
//let num:number=30;
/*
if(num<=1)
{
console.log(" num is not prime number");
return;
}
*/
/*
let isprime:boolean=true;
for(let i=2; i<num; i++)
{
if(num%i===0)
{
isprime=false;
}
}
if(isprime)
{
console.log(`${num} is a prime number`)
}
else
{
console.log(`${num} is not a prime number`)
}
*/
//10. Print Prime Numbers between 1 and 50
console.log("10. Print Prime Numbers between 1 and 50--------")
let pNumber:number=50;
for(let i=2; i<=pNumber; i++)
{
let isprime:boolean=true;
for(let j=2; j<i; j++)
{
if(i%j===0)
{
isprime=false;
break;
}
}
if(isprime)
{
console.log(`${i} is prime number`)
}
}

//11. Print Sum of Even Numbers between 1 and 20
console.log("11. Print Sum of Even Numbers between 1 and 20..........")
let sumEven:number=0;
for(let i:number=2; i<=20; i=i+2)
{
sumEven=sumEven+i
}
console.log(`${sumEven}`)

//12. Print Sum of Odd Numbers between 1 and 20
console.log("12. Print Sum of Odd Numbers between 1 and 20..........")
let sumOdd:number=0;
for(let j:number=1; j<=20; j +=2)
{
sumOdd=sumOdd+j;
}
console.log(`${sumOdd} is the sum of odd number`)

//13. Print Table of 7
console.log("13. Print Table of 7.......")
let sumoftable:number=0;
for(let i:number=7; i<=70; i +=7)
{
console.log(`${i}`)
}

//14. Print Numbers Divisible by 3 and 5 from 1 to 100
console.log("14. Print Numbers Divisible by 3 and 5 from 1 to 100")
for(let i:number=1; i<=100; i++)
{
if(i%3===0 && i%5===0)
{
console.log(`${i}`)
}
}

//15. Count Number of Digits in a Number

console.log("15. Count Number of Digits in a Number.........")
let num: number = 123456;
let count: number = 0;
for (let n: number = num; n > 0; ) {
    n = Math.floor(n / 10)
    count++;
}
console.log(count);

//16. Find Sum of Digits in a Number
console.log("Find Sum of Digits in a Number......")
let num2:number=12345;
let sum:number=0;
for(let m:number=num2; m>0;)
{
let cnt=m%10; //get last digit
sum=sum+cnt; //add last digit
m=(Math.floor(m/10)); //remove last digit and save with lastet
}
console.log(sum)
//17. Print Multiples of 7 between 1 and 100
console.log("Print Multiples of 7 between 1 and 100.....")
let num3:number=100;
for(let i:number=7; i<=100; i +=7)
(
console.log(i)
)

//18. Calculate the sum of all even numbers from 1 to N.
console.log("Calculate the sum of all even numbers from 1 to N.......")
let N: number = 50; // Example value for N
let sumEvenN: number = 0;
for (let i: number = 2; i <= N; i += 2) {
    sumEvenN += i;
}
console.log(sumEvenN)

//Continue
//19. Write a program to print the odd numbers from 1 to 20 using a for loop. Use the continue statement to skip even numbers
console.log("print the odd numbers from 1 to 20 using a for loop. Use the continue statement to skip even numbers.....")
let oNum:number=20;
for(let i:number=1; i<=20; i++)
{
if(i%2===0)
{
continue
}
else
{
console.log(i)
}

}
//20. Write a program to print numbers from 1 to 30, but skip numbers that are multiples of 5. Use the continue statement within a while loop.
console.log("print numbers from 1 to 30, but skip numbers that are multiples of 5..........")
let num30:number=30
for(let i=1; i<=30; i++)
{
if(i%5===0)
{
continue
}
else
{
console.log(i)
}
}

//Break
//21. Write a program to find and print the first even number between 1 and 10 using a for loop. Use the break statement to exit the loop as soon as you find the first even number.
console.log("First even number from 1 to 10")
let fEven:number=10;
for(let i=1; i<=10; i++)
{
if(i%2===0)
{
console.log(`first even number is:${i}`)
break;
}
}

//22. Write a program to print numbers from 1 to 30. Stop printing and exit the loop when you find a number greater than 15. Use the break statement within a for loop.
console.log("find a number greater than 15......")
let numberGreaterthan;
for(let i=1; i<=30; i++)
{
if(i>15)
{
console.log(`numberGreaterthan is:${i}`)
break;
}
}
