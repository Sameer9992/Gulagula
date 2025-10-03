/*//console.log("array declaration/assign value approach1")
let names:string[]=["john", "peter", "smith", "scotch"];
console.log(names);

//console.log("approach:2 using the genric way Array<T>");

let empnames:Array<string>=["john", "peter", "smith", "scotch"];
console.log(empnames);
*/
/*
//console.log("store numer in array");
let empid:Array<number>=[101, 102, 103, 104];
console.log(empid);
/*
//console.log("store combine data string & number");
let data:Array<string | number | boolean>=["john", "peter", "smith", "scotch",101, 102, 103, 104, true];
console.log(data);
*/

/*
//console.log("store mix data");
let mix:Array<any>=[1, "john", true, null];
console.log(mix.length);
console.log(mix);
*/
/*
//Example 1:Iterating over an array using a traditional for loop
let empnames:Array<string>=["john", "peter", "smith", "scotch"];
console.log("Size of an Array",empnames.length);
console.log("Employees Names.............")
for(let i=0; i<empnames.length; i++) //i<=empnames.lenght-1;
{
console.log(empnames[i]);  //i is representing an index
       
}
*/


/*
// Example2: Iterating using the 'for.....in' loop (indexes)
let empid:Array<number>=[101, 102, 103, 104];
console.log("Employee Ids......")
for(let i in empid )
    {
        console.log(empid[i]);
    } 
        */
   /* 
// Example3: Iterating using the 'for.....of' loop (values)
//let mixedData:Array<any>=[1, "john", true, "elish"];
let data:Array<string | number>=["john", "peter", "smith", "scotch",101, 102, 103, 104];
console.log("Mixed Data........");
for(let g of  data)
{
console.log(g);
}
*/
/*
//Example 4:passing an array to the function 
//search an element in a array using function 
function search(ele:number, arr:number[]):boolean
{
    for(let i=0; i<arr.length; i++)
    {
if(arr[i]===ele)
{
    return true;  //element found
}
    }
    return false;  //element not found
}
let arr:number[]=[10,20,30,40,50];

console.log(search(30,arr)); //true
console.log(search(100,arr)); //false
console.log(search(40,arr));

*/
/*
//Example 5:passing an array to the function 
function research(ele:string, arr1:string[]):boolean
{
    for(let i=0; i<arr1.length; i++)
    {
        if(arr1[i]===ele)
        {
        
            return true
        }
    }
        return false
    }

 let arr1:string[]=["santu","priya","prince","anshu"];

 console.log(research("anshu",arr1))
 console.log(research("prince",arr1))
 console.log(research("santu",arr1))
 */
/*
 //A function can take an array as input and return a modified array.
 //Example6: Capitalizing Words in an Array
 function convertintocapitallater(arr:string[]):string[]
 
 {
    let result: string[] = [];
    for(let i=0; i<arr.length; i++)
        
{
    result[i]=arr[i].toUpperCase();
}
return result;
 }
 
let arr:string[]=["hello", "world", "typescript"];
console.log(convertintocapitallater(arr));

*/

// Example 1: Tuple with two values
let person: [string, number] = ["Alice", 25];

console.log(person[0]); // Output: Alice
console.log(person[1]); // Output: 25
console.log(person);

// Example 2: Tuple with multiple values
let user: [number, string, boolean, number, string]; // Declaring a tuple variable
user = [1, "Steve", true, 20, "Admin"]; // Initializing the tuple

console.log(user);

// Example 3: Iterating over a tuple using a traditional for loop
for (let i = 0; i < user.length; i++) {
    console.log(user[i]);
}

// Example 4: Iterating using a 'for...in' loop (index-based iteration)
for (let i in user) {
    console.log(user[i]); // 'i' represents the index of the tuple
}

// Example 5: Iterating using a 'for...of' loop (value-based iteration)
for (let element of user) {
    console.log(element); // 'element' represents the actual value
}

// Example 6: Tuple Array (Array of Tuples)
let students: [number, string][] = [
    [101, "Smith"],
    [102, "Scott"],
    [103, "Mary"]
];

console.log(students[0]); // Output: [101, "Smith"]
console.log(students[1]); // Output: [102, "Scott"]
console.log(students[2]); // Output: [103, "Mary"]



