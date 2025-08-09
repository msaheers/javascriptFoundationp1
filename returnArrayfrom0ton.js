/* Input is a number n. 
if n is less than or equal to 0 => stop and show error message. 
Create an empty array. 
Use a for loop to go from 0 to n 
Add each number to the array .push().
Return the completed array. */ 

function rangeToN(n) {
    if (n <= 0) {
        return "Please enter a number greater than 0.";
    }

    let arr = [];
    for (let i = 0; i <=n; i++) {
        arr.push(i);
    }

    return arr;
}

console.log(rangeToN(10));