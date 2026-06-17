// Callback Task

// TASK;
// 1.Basic Callback Execution
//  Write a function called processNumber that accepts a number and a callback function. The processNumber function should double the number and pass the result to the callback function.
// 2.Callback with Array Iteration
//  Write a function called forEachElement that takes an array and a callback function. The function should iterate over the array and execute the callback function for each element, passing the element as an argument.
// 3.Simple Delayed Callback
//  Write a function sayHello that accepts a name and a callback function. Use setTimeout to wait for 1 second and then call the callback function, passing the message "Hello, [name]!" (replace [name] with the provided name).
// 4.Callback on Condition
//  Write a function checkEven that accepts a number and two callback functions. If the number is even, call the first callback with the number. If the number is odd, call the second callback with the number.
// 5.Sequential Callbacks
//  Write a function performTasks that accepts a number and two callback functions. First, add 5 to the number using the first callback, and then multiply the result by 2 using the second callback. Log the final result to the console.


//task1
function processNumber(num, callback) {
    const result = num * 2;
    callback(result);
}

//task2
function forEachElement(array, callback) {
    for (let i = 0; i < array.length; i++) {
        callback(array[i]);
    }
}

//task3
function sayHello(name, callback) {
    setTimeout(() => {
        callback(`Hello, ${name}!`);
    }, 1000);
}

//task4
function checkEven(num, evenCallback, oddCallback) {
    if (num % 2 === 0) {
        evenCallback(num);
    } else {
        oddCallback(num);
    }
}

//task5
function performTasks(num, callback1, callback2) {
    const result1 = callback1(num);
    const result2 = callback2(result1);
    console.log(result2);
}

// Example usage:
processNumber(5, (result) => {
    console.log(`Doubled number: ${result}`);
}); 
forEachElement([1, 2, 3], (element) => {
    console.log(`Element: ${element}`);
}
);
sayHello("Alice", (message) => {
    console.log(message);
}); 
checkEven(4, (num) => {
    console.log(`${num} is even.`);
}, (num) => {
    console.log(`${num} is odd.`);
});
performTasks(10, (num) => num + 5, (num) => num * 2);
