/* input: an array of numbers. 
Use Math.max() with the spread operator ... 
=> to pass all numbers to the function. 

Store the result in variable max. 
This works because Math.max(4, 1, 4, 5) return 5. 
*/

let array = [4, 1, 4, 5]; 
let min = Math.min(...array);

console.log(min); 