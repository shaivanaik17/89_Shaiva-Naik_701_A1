// Dependent tasks are tasks where the next task can start only after the previous task is completed.

const fs = require("fs").promises;

// Create/Write file
fs.writeFile("example.txt", "Hello Node JS!!")
.then(() => {
    console.log("Task 1: File Created");

    // Append data
    return fs.appendFile("test.txt", "\ndependent tasks using fs module with chained promises");
})

.then(() => {
    console.log("Task 2: Data Appended");

    // Read data from file
    return fs.readFile("test.txt", "utf-8");
})

.then((data) => {
    console.log("Task 3: File Content:-");
    console.log(data);
})

.catch((err) => {
    console.log("Error: ", err);
});