let username: string;
let age: number;
let job: string;

function addInput(): void {
    username = String(prompt("Enter your name:"));
    age = Number(prompt("Enter your age:"));
    job = String(prompt("Enter your job:"));
}

function displayInfo(): void {
    console.log("Name: " + username);
    console.log("Age: " + age);
    console.log("Job: " + job);
}

addInput();
displayInfo();
