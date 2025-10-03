/*// Ex 1: Get index of all the fruites along with value.
//Syntax: array.forEach(function(currentValue, index, array){})
let fruits: string[] = ['apple', 'banana', 'orange', 'mango', 'kiwi'];


fruits.forEach(function (element, index){
    console.log(`${index}, ${element}`)
});
*/

/*
fruits.forEach((element, index) =>{
    console.log(`${index}, ${element}`)   
});
*/
/*
// Ex 2: Print all fruite names in uppercase:
console.log("All fruits in UPPERCASE:");
let fruits: string[] = ['apple', 'banana', 'orange', 'mango', 'kiwi'];
fruits.forEach((element, index) => {
    console.log(index, element.toUpperCase() );
});
*/

// 2. map() - Creates a new array with the result of calling the function on every element of an array
// It Takes function as a parameter.
// Returns the same number of elements that we have in original array.

// Syntax: array.map(function(currentValue, index, array){})

// Ex1: Req: Get square of all the numbers in an array. Ex: [1,2,3] then result should be [1,4,9]
/*
let numbers: number[] = [1, 2, 3, 4, 5];
let sqare=numbers.map((num) =>
{
return(num*num)
});
console.log(sqare);
*/
/*
//Ex2: Double each number  [1,2,3,4,5] --->  [2,4,6,8,10]
let numbers: number[] = [1, 2, 3, 4, 5];
let doubleNumbers = numbers.map((num) => num * 2);
console.log("Doubled numbers:", doubleNumbers); // [2, 4, 6, 8, 10]
*/

// 3. filter() - Creates a new array with all the elements that pass/satisfy the function
// It Takes function as a parameter.
// Returns either same or fewer number of elements compared to original array.

// Syntax: array.filter(function(currentValue, index, array){})

// Ex1: Get the only even numbers from an array
/*
let numbers: number[] = [1, 2, 3, 4, 5];
let evenNumbers = numbers.filter((num) => {
    return num % 2 === 0;
});
console.log("Even numbers:", evenNumbers); // Output: [2, 4]

let oddNumbers = numbers.filter((num) => {
    return num % 2!== 0;
});
console.log("odd numbers:", oddNumbers);
*/


// 4. reduce() - Applies a function on every element of an array and returns a single value.

// Syntax: array.reduce(function(accumulator, currentValue, index, array){})

// accumulator - The accumulated value from previous iteration
// currentValue - The current element being processed

//Ex1: Get the total (sum) of all the elements in an array


/* Using Traditional loop
let total=0;
for(let i=0;i<numbers.length;i++)
{
    total=total+numbers[i];    // here is total is an accumulator for ex.
}
console.log("Sum of Array elements: "+total); //27
*/
let numbers: number[] = [1, 2, 3, 4, 5];
let reducedResult = numbers.reduce((total, element) => {
    return total + element;
}, 0); // Initial value of accumulator is 0

console.log("Reduced Result (Total of an Array):", reducedResult); // Output: 15


//=============================================================================


// 5. some() - Checks if any element satisfies a condition
// Returns true if at least one element passes the condition, else false

// Syntax: array.some(function(currentValue, index, array){})

//Ex1: 
let hasNegative = numbers.some((element) => element < 0);
console.log("Does numbers have any negative numbers?", hasNegative); // Output: false

//Ex2:
let hasPositive = numbers.some((element) => element > 0);
console.log("Does numbers have any positive numbers?", hasPositive); // Output: true


//=============================================================================


// 6. every() - Checks if all elements satisfy a condition
// Returns true if all elements pass the condition, else false

// Syntax: array.every(function(currentValue, index, array){})

//Ex1: 
let allEven = numbers.every((element) => element % 2 === 0);
console.log("Are all numbers even?", allEven); // Output: false

//Ex2:
let allGreathanOne = numbers.every((element) => element > 1);
console.log("Are all Greater Than One?", allGreathanOne); // Output: false

//Ex3:
let allPositive = numbers.every(num => num > 0);
console.log("Are all numbers positive?", allPositive); // true