console.log("1. push()......");
let num:number[]=[1, 2, 3 ,4]
 num.push(4,2);
console.log(num);

console.log("2. pop().......")
num.pop()
console.log(num);

console.log("3.shift().......")
num.shift()
console.log(num);

console.log("4.unshift()........")
num.unshift(15)
console.log(num);

console.log("5.concat().......")
let a=[1, 2]
let b=[3, 4]
//let add=a.concat(b)
//console.log(add);
console.log(a.concat(b));

console.log("6.slice()......")
let fruits = ['kiwi', 'apple', 'banana', 'mango', 'chery'];
let selected = fruits.slice(1, 4);
console.log(selected);
/*
console.log("7.splice(remove)....")
let frts:string[] = ['apple', 'banana', 'cherry'];
frts.splice(2,1)
console.log(frts)
*/
console.log("7.splice(add)....")
let addf=['apple', 'banana', 'cherry', 'mango'];
addf.splice(2,1, 'orange', 'papaya')
console.log(addf);


console.log("8.indexOf().......")
let frts = ['apple', 'banana', 'cherry'];
console.log(frts.indexOf('banana'));

console.log("9.includes()........")
console.log(frts.includes('banana'));

console.log("10.toString().......")
let numbers = [1, 2, 3];
console.log(numbers.toString());



