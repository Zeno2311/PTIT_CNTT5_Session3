let a = "Banana";
// Lặp ký  tự bị trùng lặp ra khỏi chuỗi
function removeDuplicates(str) {
    let result = "";
    for (let i = 0; i < str.length; i++) {
        if (result.indexOf(str.charAt(i)) === -1) {
            result += str.charAt(i);
        }
    }
    return result;
}
let b = removeDuplicates(a);
console.log(b); // "Ban"
export {};
