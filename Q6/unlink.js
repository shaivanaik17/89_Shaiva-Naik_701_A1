const fs = require('fs');

// Simple promisify function
function unlinkPromise(file) {
  return new Promise((resolve, reject) => {
    fs.unlink(file, (err) => {
      if (err) reject(err);
      else resolve("File deleted: " + file);
    });
  });
}

// Call the promisified function
unlinkPromise('delete.txt')
  .then(msg => console.log(msg))
  .catch(err => console.error("Error:", err.message));
