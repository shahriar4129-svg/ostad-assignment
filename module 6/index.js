// 1. Print numbers from 1 to 10 using a for loop
for (let i = 1; i <= 10; i++) {
  console.log(i);
}

// 2. A basic function that returns "Hello World!"
function helloWorld() {
  return "Hello World!";
}

// Pass the returned value as an argument and receive it via props (parameter object)
function printMessage(props) {
  return props.message;
}

console.log(printMessage({ message: helloWorld() }));

// 3. if-else condition: greater than 50 -> "Pass", otherwise -> "Fail"
const number = 75;

if (number > 50) {
  console.log("Pass");
} else {
  console.log("Fail");
}
