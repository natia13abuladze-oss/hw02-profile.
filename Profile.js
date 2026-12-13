// The file creates student profile card with variables;
//'const's are below - facts which is not changing;
const name = "Natia"
const city  = "Batumi"
const student = true;
// 'let' are below - facts which is changing;
let age = 28;
let completedHomeworks = 2;
//One of the 'let' value to be adjusted later on;
completedHomeworks = completedHomeworks + 1;
//Profile Card Below;
console.log("Profile Card")
console.log(`Name: ${name}`);
console.log(`City: ${city}`);
console.log(`Student: ${student ? "YES" : "NO"}`);
console.log(`Age: ${age}`);
console.log(`Completed Homeworks: ${completedHomeworks}`)
//Typeof for variables to identify the type;
console.log(`Typeof Name: ${typeof name}`)
console.log(`Typeof Age: ${typeof age}`)
console.log(`Typeof Student: ${typeof student}`)