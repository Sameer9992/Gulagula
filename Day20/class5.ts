//If condition:
//1.Check if a character is uppercase.
console.log("Check if a character is uppercase......")
/*
let ch:string='A'
if(ch>='A' && ch<='Z')
{
console.log(`${ch} is uper case later`)
}
*/
let ch:string='A'
let dub:string=ch
if(ch===dub.toUpperCase())
{
console.log(`${ch} is uper case later`)
}
else if(ch===dub.toLowerCase())
{
console.log(`${ch} is lower case later`)
}
else
{
console.log(`${ch} is somthing wrong`)
}

//2.Check if a number is a multiple of 10.
console.log("Check if a number is a multiple of 10.....")
let num:number=20;
if(num%10===0)
{
console.log(`${num} is multiple of 10`)
}
else
{
console.log(`${num} is not multiple of 10`)
}

//If else condition:
//3.Check if a person is a teenager (age between 13 and 19).
console.log("Check if a person is a teenager (age between 13 and 19).")
let num1:number=20
if(num1>=13 && num1<=19)
{
console.log(`${num1} age person is a teenager`)
}
else
{
console.log(`${num1} age person is not in a teenager`)
}
//4.Compare two numbers and print the larger one.
console.log("Compare two numbers and print the larger one.......")
let num2:number=5
let num3:number=10
if(num3>=num2)
{
console.log(`${num3} is greater than ${num2}`)
}
else
{
console.log(`${num3} is less than ${num2}`)
}

//5.Check if a number is positive, negative, or zero.
console.log("Check if a number is positive, negative, or zero.....")
let num4:number=-1
if(num4>0)
{
console.log(`${num4} is positive number`)
}
else if(num4<0)
{
console.log(`${num4} is negative number`)
}
else if(num4===0)
{
console.log(`${num4} is zero`)
}
else
{
console.log(`${num4} is something wrong`)
}
//6.Check if a person is eligible for a senior citizen discount (age >= 60).
console.log("Check if a person is eligible for a senior citizen discount (age >= 60).......")
let num5:number=55
if(num5>=60)
{
console.log("person is eligible for senior citizen discount")
}
else
{
console.log("person is not eligible for senior citizen discount")
}

//Nested if else:
//7.Check if a number is positive and even.
console.log("Check if a number is positive and even.....")
let num6:number=-7
if(num6%2===0 && num6>0)
{
console.log(`${num6} is positive and even`)
}
else if(num6%2===0)
{
console.log(`${num6}  is even but not positive`)
}
else if(num6>0)
{
console.log(`${num6}  is positive but not even`)   
}
else
{
console.log(`${num6}  is neither positive nor even`) 
}

//8.Check if a character is an uppercase vowel.
console.log("Check if a character is an uppercase vowel.....")
/*
let ch2:string='f'
let dubV:string=ch2;


if(ch2===dubV.toUpperCase() && ch2=== 'O' || ch2=== 'I' ||ch2=== 'U' ||ch2=== 'E' ||ch2=== 'A')
{
console.log(`${ch2} is upper case vowel`)
}
else if(ch2===dubV.toLowerCase() && ch2=== 'o' || ch2=== 'i' ||ch2=== 'u' ||ch2=== 'e' ||ch2=== 'a')
{
console.log(`${ch2} is lower case vowel`)
}
else
{
console.log(`${ch2} is either lower case nor upper case vowel`)   
}
*/
let ch3:string='g'
if('AEIOU'.includes(ch3))
{
console.log(`${ch3} is uppercase vowel`)
}
else if('aeoui'.includes(ch3))
{
console.log(`${ch3} is lowercase vowel`)
}
else
{
console.log(`${ch3} is neither a lowercase nor an uppercase vowel`)
}
//9.Find the largest of three numbers.
console.log("9.Find the largest of three numbers......")
let x:number=8, y:number=9, z:number=11
if(x>=y && z<=x)
{
console.log(`${x} is largest`)
}
else if(y>=x && z<=y)
{
console.log(`${y} is largest `)
}
else
{
console.log(`${z} is largest`)
}

//10.Check if a number is a multiple of both 5 and 10.
console.log("Check if a number is a multiple of both 5 and 10.....")
let num7:number=20
if(num7%5===0 && num7%10===0)
{
console.log(`${num7} is multiple is 5 and 10`)
}
else
{
console.log(`${num7} is not multiple is 5 and 10`)
}

//11.Check if a character is a vowel or consonant.
console.log("11.Check if a character is a vowel or consonant.")
/*
let ch4:string='g'
let uppercaseLater=ch4.toUpperCase()
if('AEIOU'.includes(uppercaseLater))
{
console.log(`${uppercaseLater} is vowel`)
}
else
{
console.log(`${uppercaseLater} later is consnant`)
}
*/
let ch4:string='f'
let uppercaseLater=ch4.toUpperCase()
if('AEIOU'.includes(ch4))
{
console.log(`${ch4} is uppercase vowel `)
}
else if('aeiou'.includes(ch4))
{
console.log(`${ch4} is lowercase vowel `)
}
else
{
console.log(`${ch4} later is consnant`)
}

//12.Check if a number is divisible by both 2 and 3.
console.log("Check if a number is divisible by both 2 and 3......")
let num8:number=40;
if(num8%2===0 && num8%3===0)
{
console.log(`${num8} is divisible both number`)
}
else if(num8%2===0)
{
console.log(`${num8} is divisible by 2 not by 3`)
}
else if(num8%3===0)
{
console.log(`${num8} is divisible by 3 not by 2`)
}
else
{
console.log(`${num8} is  not divisible by either 3 nor by 2`)
}

//Switch case:
//13.Print the corresponding month name for a given month number.
console.log("Print the corresponding month name for a given month number.....")
let month:number=10;
switch(month)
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

default:
console.log("Invalid month");

}

//14.Perform basic arithmetic operations based on user input.
console.log("Perform basic arithmetic operations based on user input......")
let operator:string='**'
let a1:number=10, b1:number=5;
switch(operator)
{
case '+':
console.log(a1+b1)
break;
case '-':
console.log(a1-b1)
break;
case '*':
console.log(a1*b1)
break;
case '/':
console.log(a1/b1)
break;
case '%':
console.log(a1%b1)
break;
case '**':
console.log(2**3)
break;

default:
console.log("Invalid oparator")

}

//15.Print the season based on the month number.
let month1:Number=12

switch (month1) 
{
    case 12:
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
    default:
        console.log("Invalid month");
}