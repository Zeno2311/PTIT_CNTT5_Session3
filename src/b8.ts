let a: number = 20;
let b: string = "abc"; 

let c: number | string;

if (typeof a === "number" && typeof b === "string") {
    // Thử chuyển b sang số nguyên
    const parsed = parseInt(b);

    if (!isNaN(parsed)) {
        c = a + parsed; // Cộng nếu b hợp lệ
    } else {
        c = "Nhập vào không hợp lệ";
    }
} else {
    c = "Nhập vào không hợp lệ";
}

console.log(c);
