/* Create a function that checks if all elements of the second array appear
in the same order in the first. */

function isSubsequence(mainArray, subArray) {
    let index = 0;

    for (let i = 0; i < mainArray.length; i++) {
        if (mainArray[i] === subArray[index]) {
            index++;
        }
    }
return index === subArray.length;

}

let array = [1, 2, 3, 4, 5]; 
console.log(isSubsequence(array, [1, 5])); //true
console.log(isSubsequence(array, [5, 2])); //false 
