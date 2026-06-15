let signal = "red";

switch (signal) {
    case "red":
        console.log("Stop");
        break;
    case "yellow":
        console.log("Get Ready");
        break;
    case "green":
        console.log("Go");
        break;
    default:
        console.log("Invalid Signal");
}

for (let i = 1; i <= 30; i++) {
    console.log(`Employee ${i} Present`);
}

let balance = 10000;

while (balance > 0) {
    balance -= 500;
    console.log(`Remaining Balance: ₹${balance}`);
}


let age = 20;
let percentage = 75;
let examPassed = true;

if (age >= 18) {
    if (percentage >= 70) {
        if (examPassed) {
            console.log("Admission Approved");
        } else {
            console.log("Rejected: Entrance Exam Not Passed");
        }
    } else {
        console.log("Rejected: Percentage Below 70");
    }
} else {
    console.log("Rejected: Age Below 18");
}



function delivery(customerName, foodItem, deliveryAddress) {
    console.log(
        `${customerName}, your ${foodItem} will be delivered to ${deliveryAddress}`
    );
}

delivery("venky", "Pizza", "Hyderabad");

function calculateSalary() {
    return 50000;
}

function calculateBonus(salary) {
    return salary + salary * 0.1;
}

let salary = calculateSalary();
console.log("Final Salary:", calculateBonus(salary));




function applyDiscount(amount, callback) {
    let discounted = amount - amount * 0.1;
    callback(discounted);
}

function generateInvoice(finalAmount) {
    console.log("Invoice Amount:", finalAmount);
}

applyDiscount(10000, generateInvoice);




function* offers() {
    yield "10% OFF";
    yield "20% OFF";
    yield "Free Delivery";
    yield "Buy 1 Get 1";
}

let offer = offers();

console.log(offer.next().value);
console.log(offer.next().value);
console.log(offer.next().value);
console.log(offer.next().value);


let scienceStudents = ["Sekhar", "Kiran"];
let commerceStudents = ["Suresh", "Raj"];

let students = [...scienceStudents, ...commerceStudents];

console.log(students);

function totalMarks(studentName, ...marks) {
    let total = marks.reduce((sum, mark) => sum + mark, 0);
    console.log(`${studentName} Total Marks: ${total}`);
}

totalMarks("venky", 80, 90, 85, 95);



let employee = {
    name: "Sekhar",
    department: "IT",
    salary: 50000,
    experience: 3
};

let { name, department, salary: sal, experience } = employee;

console.log(name);
console.log(department);
console.log(sal);
console.log(experience);

let products = [
    { name: "Mobile", price: 15000, category: "Electronics" },
    { name: "Book", price: 500, category: "Education" },
    { name: "Laptop", price: 60000, category: "Electronics" }
];

let result = products.filter(product => product.price > 5000);

console.log(result);




let customers = [
    { name: "ajay", purchase: 30000 },
    { name: "Sekhar", purchase: 60000 },
    { name: "prasad", purchase: 70000 }
];

let premium = customers.find(c => c.purchase > 50000);

console.log(premium);



let expenses = [10000, 25000, 5000, 15000];

let total = expenses.reduce((sum, expense) => sum + expense, 0);

console.log("Total Expenses:", total);

let players = [
    { name: "Player1", age: 20 },
    { name: "Player2", age: 22 },
    { name: "Player3", age: 19 }
];

let eligible = players.every(player => player.age > 18);

console.log(eligible);



let Players = [
    { name: "Player1", age: 20 },
    { name: "Player2", age: 22 },
    { name: "Player3", age: 19 }
];

let Eligible = players.every(player => player.age > 18);

console.log(eligible);


let candidates = [
    { name: "mohan", skills: ["Java"] },
    { name: "chandu", skills: ["React", "Node"] }
];

let hasReact = candidates.some(c =>
    c.skills.includes("React")
);

console.log(hasReact);


let mobile = "123498756";

if (
    mobile.length === 10 &&
    (mobile.startsWith("9") ||
     mobile.startsWith("8") ||
     mobile.startsWith("7") ||
     mobile.startsWith("6"))
) {
    console.log("Valid Mobile Number");
} else {
    console.log("Invalid Mobile Number");
}


let title = "Learn JavaScript Complete Course";

let slug = title.toLowerCase().split(" ").join("-");

console.log(slug);



let employees = [
    { name: "abhi", salary: 50000 },
    { name: "raju", salary: 70000 },
    { name: "mohan", salary: 40000 }
];

employees.sort((a, b) => b.salary - a.salary);
console.log(employees);

employees.sort((a, b) => a.salary - b.salary);
console.log(employees);



let movies = ["salar", "Pushpa", "KGF"];

let bookingIds = movies.map((movie, index) => ({
    movie,
    bookingId: `BOOK${index + 1}`
}));

console.log(bookingIds);