//CLASS-6
/*
//1. Write a program to calculate the sum of the first 10 natural numbers using a while loop.
//While loop
let num1:number=1;
let sum:number=0
while(num1<=10)
{
sum=sum+num1;
num1++;
}
console.log(sum);
//2. Write a program to calculate the factorial of a given number using a while loop.
console.log("factorial of a given number using a while loop--------")
let num:number=5;
let j=num;
let factorial=1;
while(j>1)
{
factorial=factorial*j
j--
}
console.log(factorial);
//3. Write a program to reverse a given number using a while loop.
/*
let numberToReverse: number = 12345;
let reversedNumber: number = 0;
while (numberToReverse > 0) {
    let digit: number = numberToReverse % 10; // Get last digit
    reversedNumber = reversedNumber * 10 + digit; // Append digit
    numberToReverse = Math.floor(numberToReverse / 10); // Remove last digit
}
console.log("Reversed Number:", reversedNumber);
*/
/*
let num5:number=456789;
let reversedNumber:number=0;
while(num5>0)
{
let digit:number=num5 % 10;  // Get last digit
reversedNumber=reversedNumber * 10 +digit; //// Append digit
num5=Math.floor(num5 / 10);  //Remove last digit
}
console.log(reversedNumber);

//4. Write a program to check if a given number is a prime number using a while loop.
let primeNumber:number=39;
let isprime:boolean=true;
let k:number=2;
while(k*k<=primeNumber)  //check upto square root of number
{
if(primeNumber%k===0)  //if divisible, not prime number
{
isprime=false
break;
}
k=k+1;  //increase k
}
console.log(primeNumber, "is", isprime ? "a prime number" : "not a prime number");

//5. Write a program to find the largest digit in a given number using a while loop.
let numberTocheck:number=98765;
let largestDigit:number=0;
while(numberTocheck>0)
{
let digit:number=(numberTocheck % 10) //get last digit
if(digit>largestDigit)
{
largestDigit=digit //Update largest digit
}
numberTocheck=Math.floor(numberTocheck / 10); //remove last digit

}
console.log(largestDigit)

//6. Write a program to check if a given number is a palindrome using a while loop.
let palindromeNumber:number=12321; 
let originalNumber:number=palindromeNumber;
let reversepalindromeNumber:number=0;
while(palindromeNumber>0)
{
let digit:number=(palindromeNumber % 10);  //get last digit number
reversepalindromeNumber=reversepalindromeNumber*10+digit; //Append digit
palindromeNumber=Math.floor(palindromeNumber / 10); //remove last digit
}
if(originalNumber===reversepalindromeNumber)
{
console.log(originalNumber, "is palindromeNumber");
}
else
console.log(originalNumber, "is not palindromeNumber")

//Do-while loop
//7. Write a program to print numbers from 1 to 10 using a do-while loop.
let num8:number=1
do
{
console.log(num8);
num8++ 
  
}
while(num8<=10);

//Write a Java program that performs basic arithmetic operations (addition, subtraction,
//multiplication, and division) using a do-while loop until the user chooses to exit.
*/
//For loop
console.log("For loop------")
//9. Print Multiples of 5 from 5 to 50
for(let i=5; i<=50; i=i+5)
{
console.log(i)
}

let count:number=20
let initialNumber:number=2
for(initialNumber=2; initialNumber<=20; initialNumber=initialNumber+2)
{
console.log(initialNumber);
}

//10. Print Prime Numbers between 1 and 50
/*
let num:any=19;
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
isprime=false
}
}
if(isprime)
{
console.log("num is prime number");
}
else
{
console.log("num is not prime number");
}
*/
/*
for(let i=2; i<num/2; i++)
{
if(num%i===0)
{
isprime=false
break;
}
}
if(isprime)
{
console.log("num is prime number);
}
else
{
console.log("num is not prime number");
}
*/
let primeNumber:number=50
for(let i=2; i<=primeNumber; i++)
{
let isprime:boolean=true;
for(let j=2; j<i; j++) 
{
if(i%j===0)
{
isprime=false
break;
}
}
if(isprime)
{
console.log(`${i} is prime number`);
}

}


