//Arithmetic Operators

let num1 = 20;
let num2 = 5;

console.log("Addition:", num1 + num2);
console.log("Subtraction:", num1 - num2);
console.log("Multiplication:", num1 * num2);
console.log("Division:", num1 / num2);
console.log("Modulus:", num1 % num2);





// string example

let str1 = "Hello";
let str2 = "World";
console.log("String length sum:", str1.length + str2.length);





//Assignment Operators

let a = 10;
a += 5;
console.log("Assignment += :", a);

let text = "Hi";
text += " Everyone";
console.log("String += :", text);




// Comparison Operators

let x = 15;
let y = 20;

console.log("x > y :", x > y);
console.log("x == y :", x == y);




// string comparison
console.log("'mango' > 'orange' :", "mango" > "orange");
console.log("'watermelon' > 'muskmelon' :", "watermelon" > "muskmelon");




//Logical Operators

let age = 24;

console.log(age > 18 && age < 30);
console.log(age < 18 || age > 20);
console.log(!(age > 30));



// string 

let username = "admin";
console.log(username === "admin" && username.length > 3);



//Ternary Operator
//    condition ? valueIfTrue : valueIfFalse

let marks = 80;

let result = marks >= 50 ? "Pass" : "Fail";
console.log("Result:", result);





// string example

let word = "javascript";
let size = word.length > 5 ? "Long word" : "Short word";
console.log(size);





// nested ternary

let score = 90;
let grade = score >= 90 ? "A" : score >= 75 ? "B" : score >= 50 ? "C" : "Fail";

console.log("Grade:", grade);





//Comma Operator

let value = (10 + 5, 20 + 5, 50);
console.log("Comma operator result:", value);





// string example

let textValue = ("Hi", "Welcome", "JavaScript");
console.log(textValue);





//Unary Operators

let numStr = "25";
console.log(+numStr);


let num3 = 10;
console.log(-num3);


let count = 5;
count++;
console.log("Increment:", count);


count--;
console.log("Decrement:", count);


console.log(!true);


console.log(typeof 100);
console.log(typeof "hello");


let person = { name: "John", age: 30 };
delete person.age;
console.log(person);




// void Operator
let v = void (10 + 20);
console.log("Void result:", v);




// Relational Operators

let numbers = [10, 20, 30];
console.log(20 in numbers);

function Car() {}
let car1 = new Car();

console.log(car1 instanceof Car);



// string ex
console.log("length" in new String("hello"));
console.log("hello".length); 



// BigInt Operators

let big1 = 12345678901234567890n;
let big2 = 10n;

let bigSum = big1 + big2;
console.log("BigInt Sum:", bigSum);




//String Operators

let first = "Hello";
let last = "Sreekar";

console.log(first + " " + last);

let msg = "Hi";
msg += " JavaScript";
console.log(msg);

console.log("apple" < "banana");




//  Basic Patterns

//      obj?.prop
//      obj?.[expr]
//      obj?.method?.()
//      array?.[index]




//Chaining Operator

let student = {
  name: "Sreekar",
  age: 24,
  address: {
    city: "Hyderabad",
  },
};

console.log(student?.name);
console.log(student?.address?.city);
console.log(student?.contact?.phone);




// array 
let arr = [100, 200];
console.log(arr?.[1]);




// method 
let obj = {
  greet() {
    return "Hello!";
  },
};

console.log(obj.greet?.());


