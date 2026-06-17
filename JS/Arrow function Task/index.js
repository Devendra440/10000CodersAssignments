    // Arrow function Task

    // TASK;

    // 1.          Write an arrow function that takes two parameters, a and b, and returns their sum.
    // 2.          Create an arrow function that takes a single parameter name and returns a greeting message “Hello, {name}!”
    // 3.          Write an arrow function that checks if a number is even and returns true if it is, or false otherwise.
    // 4.          Write an arrow function that accepts a number and returns true if the number is greater than 10, or false otherwise.
    // 5.          Create an arrow function that takes two strings, compares their lengths, and returns the longer string. If both have the same length, return “Equal length.”

    // SOLUTIONS;

    // 1.
    const sum = (a, b) => a + b;
    console.log(sum(5, 3)); // Output: 8

    // 2.
    const greet = name => `Hello, ${name}!`;
    console.log(greet("Alice")); // Output: Hello, Alice!

    // 3.
    const isEven = num => num % 2 === 0;
    console.log(isEven(4)); // Output: true
    console.log(isEven(5)); // Output: false

    // 4.
    const isGreaterThan10 = num => num > 10;
    console.log(isGreaterThan10(15)); // Output: true
    console.log(isGreaterThan10(8)); // Output: false

    // 5.
    const getLongerString = (str1, str2) => {
        if (str1.length > str2.length) {
            return str1;
        } else if (str2.length > str1.length) {
            return str2;
        } else {
            return "Equal length.";
        }
    };
    console.log(getLongerString("hello", "world")); // Output: Equal length.
    console.log(getLongerString("JavaScript", "Python")); // Output: JavaScript

    