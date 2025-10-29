// function findSecondLargest(arr) {
//     let sorted = [...new Set(arr)].sort((a, b) => b - a);
//     return sorted[1];
// }


// // 2 


// function cipher(str) {
//     return str.split('').map(c => {
//         if (c >= 'a' && c <= 'z') {
//             return String.fromCharCode((c.charCodeAt(0) - 97 + 3) % 26 + 97);
//         } else if (c >= 'A' && c <= 'Z') {
//             return String.fromCharCode((c.charCodeAt(0) - 65 + 3) % 26 + 65);
//         } else {
//             return c;
//         }
//     }).join('');
// }


// // 3 

// function cipher(str) {
//     return str.split('').map(c => {
//         if (c >= 'a' && c <= 'z') {
//             return String.fromCharCode((c.charCodeAt(0) - 97 + 3) % 26 + 97);
//         } else if (c >= 'A' && c <= 'Z') {
//             return String.fromCharCode((c.charCodeAt(0) - 65 + 3) % 26 + 65);
//         } else {
//             return c;
//         }
//     }).join('');
// }
