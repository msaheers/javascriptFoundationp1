/* Write a function that recieves two values 
and counts how many even numbers exist between them, 
including them if they are even. 
if the two values are the same, return an error message. 
*/

function countEvenNumbersBetween(a, b) {
    if (a === b) {
        return "Please enter two different values.";
    }

let min = Math.min(a, b);
let max = Math.max(a, b);
let count = 0; 

for (let i = min; i <= max; i++) {
    if (i % 2 === 0) {
        count++;
    }
}

return count;

}

console.log(countEvenNumbersBetween(1, 16));

