
// 1. ცვლადები და მონაცემთა ტიპები

let name = "ოთიკო";
const age = 15;
var city = "თბილისი";

console.log(name);
console.log(age);
console.log(city);

let text = "Hello";
let number = 15;
let boolean = true;
let undefinedValue;
let nullValue = null;
let array = [1, 2, 3];
let object = {
    name: "ოთიკო",
    age: 20
};
let myFunction = function() {
    console.log("Hello JavaScript");
};

console.log(typeof text);
console.log(typeof number);
console.log(typeof boolean);
console.log(typeof undefinedValue);
console.log(typeof nullValue);
console.log(typeof array);
console.log(typeof object);
console.log(typeof myFunction);


// 2. რიცხვებზე მოქმედებები

let a = 20;
let b = 5;

console.log("ჯამი:", a + b);
console.log("სხვაობა:", a - b);
console.log("ნამრავლი:", a * b);
console.log("განაყოფი:", a / b);
console.log("ნაშთი:", a % b);

let num = 10;

num++;
console.log("გაზრდა:", num);

num--;
console.log("შემცირება:", num);


// 3. შედარების ოპერატორები

let x = 10;
let y = 5;

console.log(x == y);
console.log(x === y);
console.log(x > y);
console.log(x < y);
console.log(x >= y);
console.log(x <= y);

console.log(0 == false);
console.log(0 === false);


// 4. მომხმარებელთან ურთიერთობა

let userName = prompt("შეიყვანე შენი სახელი:");

alert("გამარჯობა, " + userName + "!");

let userAge = prompt("შეიყვანე შენი ასაკი:");

console.log("შენი ასაკია:", userAge);
console.log("მონაცემის ტიპია:", typeof userAge);

let answer = confirm("გსურს გაგრძელება?");

console.log("მომხმარებლის პასუხი:", answer);


// 5. document.write()

let firstName = "ოთიკო";
let lastName = "პაპოშვილი";
let myAge = 15;

document.write(
    "ჩემი სახელია " + firstName +
    ", გვარია " + lastName +
    " და ვარ " + myAge + " წლის."
);


// 6. პატარა პრაქტიკული დავალება

let price = 10;
let quantity = 5;

let total = price * quantity;

console.log("სრული ღირებულება:", total);
document.write("<br>სრული ღირებულებაა: " + total);

let user = prompt("შეიყვანე შენი სახელი:");

if (user === "გიორგი") {
    alert("კეთილი იყოს შენი მობრძანება, გიორგი!");
} else {
    alert("შენ გიორგი არ ხარ!");
}

const country = "საქართველო";
let numberValue = 100;
var cityName = "თბილისი";

console.log(country);
console.log(numberValue);
console.log(cityName);
