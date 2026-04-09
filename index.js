const names = ["syndy", "bob", "Martin"];

const jsonString = JSON.stringify(names);
const jsonParse = JSON.parse(jsonString);

console.log(names);
console.log(jsonString);
console.log(jsonParse);