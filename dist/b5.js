let firstName = "vu";
let lastName = "hoa";
function greet(word) {
    if (word.length === 0)
        return word;
    return word.charAt(0).toUpperCase() + word.slice(1);
}
greet(firstName);
greet(lastName);
let fullName = `${greet(firstName)} ${greet(lastName)}`;
console.log(`${fullName}!`);
export {};
