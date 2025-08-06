let username;
let age;
let job;
function addInput() {
    username = String(prompt("Enter your name:"));
    age = Number(prompt("Enter your age:"));
    job = String(prompt("Enter your job:"));
}
function displayInfo() {
    console.log("Name: " + username);
    console.log("Age: " + age);
    console.log("Job: " + job);
}
addInput();
displayInfo();
export {};
