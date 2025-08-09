/* A function that recieves a number t (1 to 4)
and returns the months of that quarter using switch... case. 
*/ 

function getQuarterMonths(t) {
    switch (t) {
        case 1:
            return ["January", "February", "March"];
        case 2:
            return ["April","May", "June"];
        case 3:
            return ["July", "August", "September"];
        case 4:
            return ["October","November", "December"];
        default:
            return "Invalid number. Please enter a number between 1 and 4. "
    }
}
console.log(getQuarterMonths(4));

// Logic breakdown: 

/* The function takes a number t as input 
Each number (1-4) represents a quarter of the year. 
We use swtich...case because it's perfect for matching exact values. 
Depending on the value of t, 
               => we return an array of 3 months.
if the number is outside 1-4, the default case returns an error message. */