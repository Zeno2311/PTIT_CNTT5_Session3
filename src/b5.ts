let firstName: string = "vu";
let lastName: string = "hoa";

function greet(word: string): string {
    if(word.length === 0) return word;
    return word.charAt(0).toUpperCase() + word.slice(1); 
}

greet(firstName);
greet(lastName);

let fullName: string = `${greet(firstName)} ${greet(lastName)}`;
console.log(`${fullName}!`);