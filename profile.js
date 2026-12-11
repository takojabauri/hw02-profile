// profile.js - prints a short profile card, updates a variable, and checks types
const firstName = "Tamar";
const city = "Tbilisi";
let age = 28;
let sessionsDone = 1;
const isStudent = true;

console.log(`Profile Card: ${firstName} from ${city}, age ${age}, student: ${isStudent}, sessions done: ${sessionsDone}`);

// Update a let variable later in the code
sessionsDone = sessionsDone + 1;
console.log(`Updated sessions done: ${sessionsDone}`);

// Print typeof for three variables
console.log(typeof firstName);
console.log(typeof age);
console.log(typeof isStudent);