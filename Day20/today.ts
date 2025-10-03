//4. Write a program to check if a given number is a prime number using a while loop.
console.log("4. Write a program to check if a given number is a prime number using a while loop...")

let n:number=22;
let k1:number=2;
let isprime:boolean=true
while(k1<n)
{
if(n%k1===0)
{
isprime=false; //is not prime number
break;
}
k1++
}
if(isprime)
{
console.log(n)
}


//5. Write a program to find the largest digit in a given number using a while loop.
console.log("5. Write a program to find the largest digit in a given number using a while loop.")
let Lnum:number=1376245;
let largestNumber=0;
while(0<Lnum)
{
let digit=Lnum%10 //get last digit 5

if(digit>largestNumber)
{
largestNumber=digit; //update largestNumber
}
Lnum=Math.floor(Lnum/10)  //update Lnum value
}
console.log(largestNumber)

//6. Write a program to check if a given number is a palindrome using a while loop.
console.log("Write a program to check if a given number is a palindrome using a while loop.....");
/*
let nP:number=123217;
let originalP=nP;
let checkP=0;
while(nP>0)
{
let digit=(nP%10) //get last digit
checkP=checkP*10+digit;
nP=Math.floor(nP/10);
}
if(checkP===originalP)
{
console.log("Number is palidrome:",originalP)
}
else
{
console.log("Number is not Palidrome:",originalP)
}
*/
//for loop
let nn:number=1232134;
let savaoriginal=nn
let saveNumber=0;
for(let i=0; i<nn; nn=Math.floor(nn/10))
{
let digit=(nn%10);
saveNumber=saveNumber*10+digit;
}
if(saveNumber===savaoriginal)
{
console.log(`${savaoriginal}: is palidrome number`)
}
else
{
console.log(`${savaoriginal}: is not palidrome number`)
}
/*
//15. Count Number of Digits in a Number //using while loop
let digitNumber:number=123456;
let saveDigit=digitNumber
let digitCount=0;
while(digitNumber>0)
{
let digit=(digitNumber%10)
digitCount=digitCount+digit
digitNumber=Math.floor(digitNumber/10)
}
console.log("Number of digit:",digitCount)
*/
//15. Count Number of Digits in a Number //using for loop
console.log("Count Number of Digits in a Number //using for loop")
let digitNumber1:number=123456;
let saveDigit1=digitNumber1
let digitCount1=0;
for(let i=0; i<digitNumber1;digitNumber1=Math.floor(digitNumber1/10))
{
let digit=(digitNumber1%10)
digitCount1=digitCount1+digit

}
console.log("Number of digit:",digitCount1)

//4. Write a program to check if a given number is a prime number using for loop
//using for loop
console.log(" Write a program to check if a given number is a prime number using for loop...")
let prime1:number=29;
let isprime1:boolean=true
for(let i=2; i<prime1; i++)
{
if(prime1%i===0)
{
isprime1=false
break;
}
}
if(isprime1)
{
console.log(`${prime1}: is prime number`)
}

//4. Write a program to check if a given number is a prime number using a while loop.
console.log("4. Write a program to check if a given number is a prime number using a while loop.")
let prime12:number=29;
let isprime12:boolean=true
let i23:number=2
while(i23<prime1)
{
if(prime12%i23===0)
{
isprime1=false
break;
}
i23++
}
if(isprime12)
{
console.log(`${prime1}: is prime number`)
}

//10. Print Prime Numbers between 1 and 50
console.log("10. Print Prime Numbers between 1 and 50 using while loop")
let primeNumber=20;
let i=2;
let isprime50:boolean=true;
while(i<primeNumber)
{
let j=2;
i++
if(i>j)
j++
if(j%i===0)
{
isprime50=false
break;
}
if(isprime50)
{
console.log(`${i}is prime number`)
}
}
