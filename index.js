// 1. Find the largest number in an array
function findMax(numbers) {
  return Math.max(...numbers);
}
console.log("1. findMax:", findMax([4, 17, 2, 99, 23]));

// 2. Count the number of words in a string
function countWords(str) {
  const trimmed = str.trim();
  return trimmed === "" ? 0 : trimmed.split(/\s+/).length;
}
console.log("2. countWords:", countWords("JavaScript is fun and powerful"));

// 3. Find the difference between the first and second arguments
function calculateDifference(first, second) {
  return first - second;
}
console.log("3. calculateDifference:", calculateDifference(50, 18));

// 4. Filter only the even numbers from an array
function filterEvenNumbers(numbers) {
  return numbers.filter((number) => number % 2 === 0);
}
console.log("4. filterEvenNumbers:", filterEvenNumbers([1, 2, 3, 4, 5, 6, 7, 8]));

// 5. Sort an array in descending order (returns a new array)
function sortArrayDescending(numbers) {
  return [...numbers].sort((a, b) => b - a);
}
console.log("5. sortArrayDescending:", sortArrayDescending([5, 2, 9, 1, 7]));

// 6. Check whether a year is a leap year
function isLeapYear(year) {
  return (year % 4 === 0 && year % 100 !== 0) || year % 400 === 0;
}
console.log("6. isLeapYear:", isLeapYear(2024), isLeapYear(2023));

// 7. Reverse a string
function reverseString(str) {
  return str.split("").reverse().join("");
}
console.log("7. reverseString:", reverseString("JavaScript"));

// 8. Sum all the elements of an array
function sumArray(numbers) {
  return numbers.reduce((total, number) => total + number, 0);
}
console.log("8. sumArray:", sumArray([1, 2, 3, 4, 5]));
