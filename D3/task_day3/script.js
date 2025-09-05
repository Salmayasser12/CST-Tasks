// 1.1
// var message = prompt("Enter your message:");
// for (var i = 1; i <= 6; i++) {
// document.writeln(`<h${i}>${message}</h${i}>`);}


// ==========================================================================================

// 1.2
// var sum = 0;
// while(true){
//     var input = prompt("Enter a number and 0 to stop :");
//     var number = parseInt(input);

//     if (number == 0)
//         break;

//     if (isNaN(number)){
//         alert("Invalid input! Please enter a Number.");
//         continue;
//     }

//     sum += number;
//     if (sum > 100)
//         break;
   
// }
// console.log("Sum = ", sum);


// ==========================================================================================



// 1.3
// var x = parseInt(prompt("Enter the first number (x):"));
// var y = parseInt(prompt("Enter the second number (y):"));
// var z = parseInt(prompt("Enter the third number (z):"));

// function checkDevisible(x, y, z) {
//   if (x % y === 0 && x % z === 0) {
//     console.log(`${x} is divisible by both ${y} and ${z}.`);
//   } else if (x % y === 0) {
//     console.log(`${x} is divisible by ${y} only.`);
//   } else if (x % z === 0) {
//     console.log(`${x} is divisible by ${z} only.`);
//   } else {
//     console.log(`${x} is not divisible by ${y} or ${z}.`);
//   }
// }

// checkDevisible(x, y, z); 

// ==========================================================================================

// // 1.4
function rangeDisplay(x, y, z) {


    var numbers = [];  
    var sum = 0;      


    var step = x < y ? 1 : -1;

if (step > 0) {
    for (let i = x; i <= y; i += step) {
        if (z === "odd" && i % 2 !== 0) {
            numbers.push(i);
            sum += i;
        } else if (z === "even" && i % 2 === 0) {
            numbers.push(i);
            sum += i;
        } else if (z === "no") {
            numbers.push(i);
            sum += i;
        }
    }
} else {
    for (let i = x; i >= y; i += step) {
        if (z === "odd" && i % 2 !== 0) {
            numbers.push(i);
            sum += i;
        } else if (z === "even" && i % 2 === 0) {
            numbers.push(i);
            sum += i;
        } else if (z === "no") {
            numbers.push(i);
            sum += i;
        }
    }
}

    console.log("Selected numbers: " + numbers.join(", "));
    console.log("Sum = " + sum);
}




var inputX = prompt("Enter the first number (x):");
var inputY = prompt("Enter the second number (y):");
var inputZ = prompt("Enter the type (odd / even / no):");

var numX = parseInt(inputX);
var numY = parseInt(inputY);


if (isNaN(numX) || isNaN(numY)) {
    alert("You Entered wrong Number , Please try again!");
} else {

    rangeDisplay(numX, numY, inputZ);
}
