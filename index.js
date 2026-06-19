const fruits = ["Apple", "Bannana", "Grapes"]
console.log(fruits[1]);
console.log(fruits[2]);
console.log(fruits.length);

// map
// Input array ka size = Output array ka size
// Har element pe operation lagata hai
// Original array change nahi hota
const numbers = [1,2,3,4,5];
const doubled = numbers.map(num => num * 2);
console.log(doubled);


const users = [
   { id : 1, name : "sam" },
   { id : 2, name : "bob" },
   { id : 3, name : "Aman" }
];

const names = users.map(user => user.name);
console.log(names);

// Rest operator

const nums = [1,2,3,4,5];
const [ffirst, ...remaining] = nums;

console.log(ffirst)
console.log(remaining);

//filter
// Condition true -> item rakho
// Condition false -> item hata do
const num = [10, 15, 20, 25, 30];
const greaterThan20 = num.filter(num => num > 20);
console.log(greaterThan20);

const employee = [
{ name: "A", active : true },
{ name: "B", active : false},
{ name: "C", active : true}
];

const activeUsers = employee.filter(emp => emp.active);
console.log(activeUsers)

//reduce
//Array ko ek single value mai convert krta hai

//***syntax***
// array.reduce((accumulator, current) => {
//    return accumulator;
// }, initialValue);

const n = [1,2,3,4];
const total = n.reduce((sum, num) => sum + num, 0);

console.log(total);

const orders = [
{ amount: 500 },
{ amount : 1000 },
{ amount : 5000 },
]

const totalRevenue = orders.reduce((total, order) => total + order.amount , 0);
console.log(totalRevenue);

// Destructuring
// Array se values nikalne ka short syntax.

// Without destructuring:

// const colors = ["Red", "Blue"];
// const first = colors[0];
// const second = colors[1];

// With destructuring:

const colors = ["Red", "Blue"];
const [first, second] = colors;
console.log(first);
console.log(second);

// MNC Level Combination Example

// Suppose API se data aaya:

const employees = [
    {
        id: 1,
        name: "shyam",
        salary: 50000
    },
    {
        id: 2,
        name: "Rahul",
        salary: 70000
    },
    {
        id: 3,
        name: "Roshan",
        salary: 40000
    }
];

// Salary > 50000 wale employees ke names:

const result = employees.filter(em => em.salary > 50000). map(em => em.name);
console.log(result);



