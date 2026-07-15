const fs = require('fs');
const zlib = require('zlib');
const path = require('path');

// Input compressed file
const inputFile = path.join(__dirname, 'file.txt.gz');
// Output decompressed file
const outputFile = path.join(__dirname, 'file_unzipped.txt');

// Create read and write streams
const readStream = fs.createReadStream(inputFile);
const writeStream = fs.createWriteStream(outputFile);

// Pipe through gunzip
readStream.pipe(zlib.createGunzip()).pipe(writeStream);

writeStream.on('finish', () => {
  console.log('File extracted to:', outputFile);
});
