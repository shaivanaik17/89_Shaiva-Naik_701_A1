// app.js
const readline = require('readline');
const chatbot = require('./chatbot');

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

console.log("Welcome to the IT Chatbot! Type your question (or 'exit' to quit).");

rl.on('line', (input) => {
  if (input.toLowerCase() === 'exit') {
    console.log("Exiting chatbot. Goodbye!");
    rl.close();
  } else {
    console.log("Chatbot:", chatbot.getResponse(input));
  }
});
