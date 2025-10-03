/* /*
//TypeScript Assignments on Arrays & Strings
let fruites:string[]=['Orange', 'Papaya', 'Manago', 'Grapes']
let numbers:number[]=[1,2,3,4,5,6,7]

//1.Add an element to the end of an array using push.
console.log("Add an element to the end of an array using push.")
let addfruites=(fruites.push('Gauava', 'chiku'))
console.log(fruites)
//2.Remove the last element from an array using pop.
console.log("Remove the last element from an array using pop")
console.log(fruites)
let removelast=fruites.pop()
console.log(fruites)
console.log(removelast)
//3.Remove the first element from an array using shift.
console.log(fruites)
console.log('Remove the first element from an array using shift.')
fruites.shift()
console.log(fruites)

//4.Add elements at the beginning of an array using unshift.
console.log("Add elements at the beginning of an array using unshift.")
console.log(numbers)
let addstart= numbers.unshift(8,9)
console.log(numbers)
//5.Concatenate two arrays using concat.
let numbers1:number[]=[10,11]
let addtwonumbers=numbers.concat(numbers1)
console.log(addtwonumbers)
//6.Extract a subarray using slice.
console.log("6.Extract a subarray using slice.")
console.log(addtwonumbers)
let extract=addtwonumbers.slice(1,5)
console.log(extract)

//7.Insert and delete elements using splice.
//add element
console.log("Insert elements using splice.")
console.log(fruites)
console.log(fruites.splice(1,0,'Apple','lichi'))
console.log(fruites)
//8.Find the index of a specific element using indexOf.
console.log("8.Find the index of a specific element using indexOf.")
console.log(fruites.indexOf('lichi'))

//9.Check if an element exists in an array using includes.
console.log("9.Check if an element exists in an array using includes.")
console.log(fruites)
console.log(fruites.includes('Manago'))
console.log(fruites.includes("Grapes"))

//10.Convert an array to a string using toString.
console.log("10.Convert an array to a string using toString.")
console.log(numbers)
console.log(numbers.toString())
console.log(fruites.toString())

//11.Iterate through an array using forEach and print each element.
console.log("Iterate through an array using forEach and print each element.")
/*
let printelement=fruites.forEach(item=>console.log(item));
*/
/*
numbers.forEach((element) => {
  console.log("Element:", element);
});
//12.Create a new array by doubling the values using map.
let arr:number[]=[1,2,3,4]
console.log("12.Create a new array by doubling the values using map.")
let doubling=arr.map((Element)=>Element*2);
console.log(doubling)

//13.Filter out even numbers from an array using filter.
console.log("13.Filter out even numbers from an array using filter......")
console.log(numbers)
let even=numbers.filter((Element)=>Element%2===0);
console.log(even);

//14.Find the sum of all numbers using reduce.
console.log("14.Find the sum of all numbers using reduce.")
let reducenumber=arr.reduce((accumlator,Element)=>accumlator+Element);
console.log(reducenumber);

//15.Check if at least one element is even using some.
console.log("15.Check if at least one element is even using some.")
console.log(arr)
console.log(arr.some((Element)=>Element%2===0))

//16.Check if all elements are positive using every.
console.log("16.Check if all elements are positive using every.")
console.log(arr.every((Element)=>Element>0))

//17.Remove duplicates from an array using filter and indexOf.
/*
So, the condition num.indexOf(item) === index means:

Only keep the first occurrence of each item and filter out the duplicates.

let num: number[] = [1, 2, 2, 3, 3, 4];
Let’s walk through .filter():

At index 0 → item is 1, indexOf(1) is 0 → ✅ keep it

At index 1 → item is 2, indexOf(2) is 1 → ✅ keep it

At index 2 → item is 2, indexOf(2) is 1 → ❌ skip it

At index 3 → item is 3, indexOf(3) is 3 → ✅ keep it

At index 4 → item is 3, indexOf(3) is 3 → ❌ skip it

At index 5 → item is 4, indexOf(4) is 5 → ✅ keep it

✅ Final result: [1, 2, 3, 4]
*/
console.log("17.Remove duplicates from an array using filter and indexOf.")
let num:number[]=[1,2,2,3,3,4,5,6]
let removeduplicate=num.filter((item,index)=>num.indexOf(item)===index);
console.log(removeduplicate)

//18.Reverse an array.
console.log("18.Reverse an array....")
let Reversearray=num.reverse()
console.log(Reversearray)

//19.Find the length of a string.
console.log("19.Find the length of a string.")
let str:string='Hello Typescript'
console.log(str.length)

//20.Convert a string to uppercase using toUpperCase.
console.log("20.Convert a string to uppercase using toUpperCase.")
let str1:string="typescript"
console.log(str1.toUpperCase());

//21.Convert a string to lowercase using toLowerCase.
console.log("Convert a string to lowercase using toLowerCase.")
let str2:string='HELLO YTPESCRIPT'
console.log(str2.toLocaleLowerCase())

//22.Get a character at a specific index using charAt().
console.log("22.Get a character at a specific index using charAt().")
console.log(str2.charAt(2));

//23.Find the position of a word using indexOf().
console.log("23.Find the position of a word using indexOf().")
let str25 = "I love coding in TypeScript";
console.log(str25.indexOf("coding"));
// 24. includes
let str26 = "Beginner TypeScript Guide";
console.log(str26.includes("Guide"));

//// 25. startsWith
let str27 = "Welcome to TS";
console.log(str27.startsWith("Welcome"));

// 26. endsWith
let str28 = "Learning TypeScript";
console.log(str28.endsWith("Script"));

// 27. replace
let str29 = "I love JavaScript";
console.log(str29.replace("JavaScript", "TypeScript"));

// 28. split + trim
let str30 = "   Hello World from TypeScript   ";
let words = str30.trim().split(" ");
console.log(words);















 