/* A function FizzBuzz(n) 
    => that returns an array of n elements: 
** If index is multiple of 3 => "Fizz"
** If multiple of 5 => "Buzz"
** Otherwise => " "
** Start counting from 1
*/

function FizzBuzz(n) {
    let result = [];

    for (let i = 1; i <=n; i++) {
        if (i % 15 === 0) {
            result.push("FizzBuzz");
        }   else if ( i % 5 === 0) {
            result.push("Buzz");
        }   else if ( i % 3 === 0) {
            result.push("Fizz");
        }   else {
            result.push(" ");
        }
    }
    return result;

}
console.log(FizzBuzz(9));

