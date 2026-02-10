// 1. Create an object
let person = {
  name: "Farhana",
  age: 22,
  sayHello: function () {
    console.log("Hello, my name is " + this.name);
  }
};

// 2. Access object properties
console.log(person.name);   
console.log(person.age);   

// Modify object property
person.age = 23;
console.log("Updated age:", person.age);

// 3. Call object method
person.sayHello();
