//CLASS 5 Assignment
//if condition
//1.Check if a character is uppercase.
let ch1:string="A"
if(ch1>="A" && ch1<="Z")
{
    console.log(`${ch1} is an uppercase latter`)
}

//2.Check if a number is a multiple of 10
let num:number=20;

if(num%10==0)
{
    console.log(`${num} is multiple of 10`);
}

//If else condition:
//3.Check if a person is a teenager (age between 13 and 19).

let age:number=20;
if(age>=13 && age<=19)
{
    console.log(`${age} age people staying in teenagar`)
}
else
{
    console.log("a person is not in teenagr");
}

//4.Compare two numbers and print the larger one.
let x:number=20,y:number=30
if(y!=x && x<=y)
{
console.log(`${y} greater then x`)
}
else
{
console.log(`${x} greater then y`)
}

//5.Check if a number is positive, negative, or zero.

let num1:number=-4
if(num1>0)
{
console.log(`${num1} number is positive`);
}
else if(num1<0)
{
console.log(`${num1} number is negtive`);
}
else
{
console.log(`${num1} number is zero`);
}
//6.Check if a person is eligible for a senior citizen discount (age >= 60).
let age2:number=70;
if(age2>=60)
{
console.log(`${age2} person is eligible for a senior citizen discount`)
}
else
{
console.log(`${age2} person is not eligible for a senior citizen discount`)    
}

//Nested if else:
//7.Check if a number is positive and even.
let num3:number=10
if(num3>0)
{
if(num3%2==0)
{
console.log(`${num3} number is positive and even `)
}
else
{
console.log(`${num3} number is not positive and even `) 
}
}

//8.Check if a character is an uppercase vowel.
let ch2:string='A'
if(ch2>='A' && ch2<='Z')
{
    if(ch2==='A' || ch2==='E' || ch2==='I' || ch2==='O' || ch2==='U')
{
    console.log(`${ch2} is an upercase vowel`);
}
}

//9.Find the largest of three numbers
let a1:number=5, b1:number=8, c1:number=3;
if(a1>b1 && a1>c1)
{
console.log(`${a1} is largest number`)
}
else if(b1>c1)
{
console.log(`${b1} is largest number`)
}
else
{
console.log(`${c1} is largest number`)
}

//10.Check if a number is a multiple of both 5 and 10.
let num4:number=30;
if(5*6===num4 && 10*3===num4)
{
    console.log(`${num4} is multiple of 5 and 10`)
}
else
{
console.log(`${num4} is not multiple of 5 and 10`)    
}

//Approach2

if(num4%5===0)
{
if(num4%10===0)
{
console.log(`${num4} is multiple of 5 and 10`) 
}
}
//11.Check if a character is a vowel or consonant
console.log("11.Check if a character is a vowel or consonant--------")
let ch3:string='M'

if(ch3==='a'|| ch3==='u'|| ch3==='e'||ch3==='o'||ch3==='i')
{
console.log(`${ch3} character is vowel`)
}
else if(ch3==='A'||ch3==='U'||ch3==='E' || ch3==='O' || ch3==='I' )
{
console.log(`${ch3} is vowel`)
}
else
{
console.log(`${ch3} is consnant`)
}

/*
console.log("12.Check if a number is divisible by both 2 and 3.--------")

let num5:number=7;
if(num5%3===0 && num5%2===0)
{
console.log(`${num5} is divisible by both number`)
}
else
{
console.log(`${num5} is not divisible by both number`)
}
*/
/*
 //another approach
 let num5:number=4;
 if(num5%3===0)
 {
if(num5%2===0)
{
console.log(`${num5} is divisible by 2 and 3`)
}
else
{
console.log(`${num5} is divisible by 2 only not by 3`)
}
 }
else
{
if(num5%3===0)
{
console.log(`${num5} is divisible by 3 only not by 2`)
}
else
{
console.log(`${num5} is not divisible by either 3 or 2`)
}
}

*/
//approach3:- Perfect approach
console.log("12.Check if a number is divisible by both 2 and 3.--------")
 let num5:number=7;
 if(num5%2===0 && num5%3===0)
{
console.log(`${num5} is divisible by 2 and 3`)
}
else if(num5%3===0)
{
console.log(`${num5} is divisible by 3 not by 2`)
}
else if(num5%2===0)
{
console.log(`${num5} is divisible by 2 not by 3`)
}
else
(
console.log(`${num5} is not divisible by either 3 or 2`)   
)
 
//13.Print the corresponding month name for a given month number.
console.log("Print the corresponding month name for a given month number------------")
let num6:number=9;
switch(num6)
{
case 1:
console.log("January")
break;
case 2:
console.log("February")
break;
case 3:
console.log("March")
break;
case 4:
console.log("April")
break;
case 5:
console.log("May")
break;
case 6:
console.log("June")
break;
case 7:
console.log("July")
break;
case 8:
console.log("August")
break;
case 9:
console.log("September")
break;
case 10:
console.log("October")
break;
case 11:
console.log("November")
break;
case 12:
console.log("December")
break;
default:
console.log("Invalid Month")
}

//14.Perform basic arithmetic operations based on user input.
console.log("Perform basic arithmetic operations based on user input.")
let operator:string='**'
let a2:number=10, a3:number=5
switch(operator)
{
case '+':
console.log(`Result ${a2+a3}`)
break;

case '-':
console.log(`Result ${a2-a3}`)
break;

case '/':
console.log(`Result ${a2/a3}`)
break;

case '%':
console.log(`Result ${a2%a3}`)
break;

case '**':
console.log(`Result ${a2**a3}`)
break;

default:
console.log("invalid operator")
}

//15.Print the season based on the month number.
console.log("15.Print the season based on the month number--------")
let month:number=2
switch(month)
{
case 1:
case 2:
console.log("Winter");
break;
case 3:
case 4:
case 5:
console.log("Spring");
   break;
case 6:
case 7:
case 8:
console.log("Summer");
    break;
case 9:
case 10:
case 11:
console.log("Autumn");
   break;
case 12:  
default:
console.log("Invalid season"); 
}


