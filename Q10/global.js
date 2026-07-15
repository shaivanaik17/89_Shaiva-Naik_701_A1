// console global object
console.log("Node JS Global Objects");

// process global object
console.log("Current Directory: ", process.cwd());
console.log("Node Version: ", process.version);

// Reading command-line arguments
console.log("Command-Line Arguments");
for(let i = 2; i < process.argv.length; i++) {
    console.log(process.argv[i]);
}

// setTimeout global object
setTimeout(() => {
    console.log("Message has been printed after 5 sec");
}, 5000);