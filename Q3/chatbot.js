// chatbot.js
function getResponse(input) {
  input = input.toLowerCase();

  if (input.includes("hello")) return "Hi! I am your IT chatbot.";
  if (input.includes("hi")) return "Hi! I am your IT chatbot.";
  if (input.includes("course")) return "We offer B.Sc.(IT),M.Sc. (IT)";
  if (input.includes("fees")) return "Fees range from 45000-50000 rs per year.";
  if (input.includes("timing")) return "Timing will be 8 to 3pm.";
  if (input.includes("bye")) return "Goodbye! Have a great day.";

  return "Sorry, I don't understand. Ask about courses or exams.";
}

module.exports = { getResponse };
