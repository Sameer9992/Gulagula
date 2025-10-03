//Class 10&11&12
/* //Array Method
//1.Add an element to the end of an array using push.
let numbers:number[]=[1,2,3,4,5];
let fruites:string[]=['Apple','Mango', 'Cherry', 'Grapes', 'Pineapple'];
console.log("Add an element to the end of an array using push....")
console.log(numbers.push(6,7))
console.log(numbers)
//2.Remove the last element from an array using pop.
console.log(numbers)
numbers.pop()
console.log(numbers)
//3.Remove the first element from an array using shift.
console.log("Remove the first element from an array using shift....")
console.log(numbers)
numbers.shift()
console.log(numbers)
//4.Add elements at the beginning of an array using unshift.
console.log(fruites)
fruites.unshift('Guava','chiku')
console.log(fruites)
//5.Concatenate two arrays using concat.
console.log("Concatenate two arrays using concat.....")
console.log(numbers)
let number1:number[]=[7,8]
let combined=numbers.concat(number1);
console.log(combined)

//6.Extract a subarray using slice.
console.log("Extract a subarray using slice......")
console.log(fruites)
let Extract=fruites.slice(1,5);
console.log(Extract);
//7.Insert and delete elements using splice.
console.log(fruites)
//Delete element
let deleteElement=fruites.splice(1,4)
console.log(deleteElement)
console.log(fruites)
//Add element
let addElement=fruites.splice(1,0)
//8.Find the index of a specific element using indexOf.
console.log("Find the index of a specific element using indexOf......")
let indexFruites=fruites.indexOf("watermelon");
console.log(indexFruites)
//9.Check if an element exists in an array using includes.
console.log("Check if an element exists in an array using includes...........")
console.log(fruites.includes("Grapes"))
//10.Convert an array to a string using toString.
console.log("10.Convert an array to a string using toString...")
console.log(fruites.toString())
*/
//Advance array method.
//11.Iterate through an array using forEach and print each element.
console.log("11.Iterate through an array using forEach and print each element.....")
let mixFruites:string[]=["Guava", "chiku", "Apple", "Mango", "Cherry", "Grapes", "Pineapple"]
console.log(mixFruites.length);
mixFruites.forEach((Element,index)=>{
console.log(`${index},${Element}`)

})

//12.Create a new array by doubling the values using map.
console.log("Create a new array by doubling the values using map.....")
let arr:number[]=[2,3,4,5]
let arrDoubling=arr.map((Element)=>{
return(Element*2)
})
console.log(arrDoubling)

//13.Filter out even numbers from an array using filter.
console.log("Filter out even numbers from an array using filter.....")
let numFilter:number[]=[1,2,3,4,5,6]
let evenNumber=numFilter.filter((num)=>{
return(num%2)
})
console.log(evenNumber);
//14.Find the sum of all numbers using reduce.
console.log("Find the sum of all numbers using reduce......")
let numReduce:number[]=[1,2,3,4,5,6]
let rNum=numReduce.reduce((accumlator,element)=>{
return(accumlator+element)

})
console.log(rNum)

//15.Check if at least one element is even using some.
console.log("Check if at least one element is even using some.......")
let numAtleast:number[]=[1,2,3,4,5,6]
let atleastOneEven=numAtleast.some((num)=>{
return(num>3)
})
console.log(atleastOneEven);

//16.Check if all elements are positive using every.
console.log("Check if all elements are positive using every.......")
let numEvery:number[]=[-2,-1,0,1,2,3,4,5,6]
let everyNumber=numEvery.every((num)=>{
return(num>0)
})
console.log(everyNumber);

//17.Remove duplicates from an array using filter and indexOf.
console.log("Remove duplicates from an array using filter and indexOf......")
let numD=[2,1,0,1,2,3,4,5,6]
let uniqueNumber=numD.filter((item, index)=>
numD.indexOf(item)===index);

console.log(uniqueNumber);
//18.Reverse an array.
console.log("Reverse an array.......")
let numR=[1,2,3,4,5,6]
let reverseNumber=numR.reverse()
console.log(reverseNumber)
//19.Find the length of a string.
console.log("Find the length of a string.......")
let collegeName:string="Amity University"
console.log(collegeName.length)
//20.Convert a string to uppercase using toUpperCase.
console.log('Convert a string to uppercase using toUpperCase.....')
let university="Delhi"
console.log(university.toUpperCase())
console.log(collegeName.toUpperCase())

//21.Convert a string to lowercase using toLowerCase.
console.log("Convert a string to lowercase using toLowerCase......")
console.log(university.toLowerCase())
console.log(collegeName.toLowerCase())
//22.Get a character at a specific index using charAt().
console.log("Get a character at a specific index using charAt()......")
let ch="welcome"
console.log(ch.charAt(3))
//23.Find the position of a word using indexOf().
console.log("Find the position of a word using indexOf().......")
let ch1="welcome to typescript"
console.log(ch1.indexOf("pt"))
//24.Check if a string includes a word using includes().
console.log("Check if a string includes a word using includes()....")
console.log(ch1.includes("welcome"))

//25.Check if a string starts with a specific word using startsWith().
console.log("Check if a string starts with a specific word using startsWith().......")
let ch3="Hello John"
console.log(ch3.startsWith("Hello"))
console.log(ch3.startsWith("John"))
//26.Check if a string ends with a specific word using endsWith().
console.log("Check if a string ends with a specific word using endsWith()......")
let ch4="Hello Sameer Raaz"
console.log(ch4.endsWith("Raaz"))
console.log(ch4.endsWith("Sameer"))
console.log(ch4.endsWith("Hello"))
//27.Replace a word in a sentence using replace().
console.log("Replace a word in a sentence using replace().......")
let ch5="Hello Sameer Raaz"
console.log(ch5.replace("Sameer","santu"))
//28.Split a sentence into words using split() and remove leading/trailing spaces using trim().
console.log("Split a sentence into words using split() and remove leading/trailing spaces using trim()....")
let ch6="   Hello World from TypeScript   ";
let words=ch6.trim().split(" ")
console.log(words)










