//1.1
// var values = [];
// for(var i = 0; i<5; i++){
//     var num = parseInt(prompt(`Enter number ${i + 1}:`));
//     values.push(num);
// }

// document.write("<h1>Sorting</h1>");
// document.write("<hr>");
// document.write("<p style='color:red;'>u've entered the values of " + values.join(" , ") + "</p>");
// //  a-b -- asc , b-a -- dec
// var ascending = values.slice().sort(function(a, b) {
//     if (a < b) return -1;
//     if (a > b) return 1;
//     return 0;
// });
// document.write("<p style='color:red;'>ur values after being sorted ascending " + ascending.join(",") + "</p>");

// var descending = values.slice().sort(function(a, b) {
//     if (a < b) return 1;
//     if (a > b) return -1;
//     return 0;
// });
// document.write("<p style='color:red;'>ur values after being sorted descending " + descending.join(",") + "</p>");

// // ------------------------------------------------------------------------------------------------------------

// 1.2
// var userWord = prompt("Enter a string to check if it's a palindrome:");
// var caseCheck = confirm("Do you want to consider case sensitivity?");

// var wordToCheck;

// if (caseCheck)
//     wordToCheck = userWord;
// else
//     wordToCheck = userWord.toLowerCase();

// var wordReversed = wordToCheck.split("").reverse().join("");

// if (wordToCheck === wordReversed)
//     alert("Yes, it is a palindrome.");

// else
//     alert("No, it is not a palindrome.");

// ------------------------------------------------------------------------------------------------------------
// 1.3
// function findLongestWord(sentence) {
//   var words = sentence.split(" ");

//   var longest = words[0];

//   for (let i = 1; i < words.length; i++) {
//     if (words[i].length > longest.length) {
//       longest = words[i];
//     }
//   }
//   return longest;
// }
// var inputSentence = prompt("Enter a Sentence");
// var result = findLongestWord(inputSentence);
// alert("The largest word is: " + result);

// ------------------------------------------------------------------------------------------------------------
// 1.4

var r = prompt("What is the value of your circle's radius");
var area = Math.PI * Math.pow(r, 2);
alert("Total area of the circle is " + area);

var num = prompt("What is the value you want to calculate its square root");
var squareRoot = Math.sqrt(num);
alert("Square root of " + num + " is " + squareRoot);

var angleDegree = prompt("What is the angle you want to calculate its cos value");
var angleInRadian = angleDegree * (Math.PI / 180);
var cosine = Math.cos(angleInRadian);
document.write("cos " + angleDegree + "° is " + cosine.toFixed(4));
