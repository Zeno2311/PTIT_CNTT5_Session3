let a: string = "Banana";

// Lặp ký  tự bị trùng lặp ra khỏi chuỗi
function removeDuplicates(str: string): string {
    let result: string = "";
    for (let i = 0; i < str.length; i++) {
        if (result.indexOf(str.charAt(i)) === -1) {
            result += str.charAt(i);
        }
    }
    return result;
}
let b: string = removeDuplicates(a);
console.log(b); // "Ban"