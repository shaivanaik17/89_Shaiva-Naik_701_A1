const fs = require('fs');

// 1. Write a file
fs.writeFile('example.txt', 'Hello, async demo file.', (err) => {
  if (err) return console.error(err);
  console.log('File created.');

  // 2. Read the file
  fs.readFile('example.txt', 'utf8', (err, data) => {
    if (err) return console.error(err);
    console.log('File content:', data);

    // 3. Append to the file
    fs.appendFile('example.txt', '\nThis line is appended.', (err) => {
      if (err) return console.error(err);
      console.log('Content appended.');

      // 4. Rename the file
      fs.rename('example.txt', 'renamed.txt', (err) => {
        if (err) return console.error(err);
        console.log('File renamed.');

        // 5. Delete the file
        fs.unlink('renamed.txt', (err) => {
          if (err) return console.error(err);
          console.log('File deleted.');
        });
      });
    });
  });
});
