// Original array
let numbers = [5, 10, 15, 20, 25];

// 1. map – double all numbers
let doubled = numbers.map(num => num * 2);
console.log("Doubled numbers:", doubled);

// 2. filter – get even numbers
let evenNumbers = numbers.filter(num => num % 2 === 0);
console.log("Even numbers:", evenNumbers);

// 3. reduce – find sum of array
let sum = numbers.reduce((total, num) => total + num, 0);
console.log("Sum of array:", sum);

// 4. find – first number greater than 10
let greaterThanTen = numbers.find(num => num > 10);
console.log("First number greater than 10:", greaterThanTen);

// 5. includes – check if value exists
let Twenty = numbers.includes(20);
console.log("Array includes 20:", Twenty);
