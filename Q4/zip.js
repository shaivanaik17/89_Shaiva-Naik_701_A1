const fs = require('fs');
const zlib = require('zlib');
const path = require('path');

// Input file
const inputFile = path.join(__dirname, 'example.txt');
// Output compressed file
const outputFile = path.join(__dirname, 'example.txt.gz');

// Create read and write streams
const readStream = fs.createReadStream(inputFile);
const writeStream = fs.createWriteStream(outputFile);

// Pipe through gzip
readStream.pipe(zlib.createGzip()).pipe(writeStream);

writeStream.on('finish', () => {
  console.log('File compressed to:', outputFile);
});
