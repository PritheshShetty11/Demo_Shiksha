const fs = require('fs');
const content = fs.readFileSync('src/i18n/lessons.ts');
const lines = content.toString().split('\n');
const line1466 = lines[1465];
console.log('Line 1466:');
console.log(line1466);
console.log('Hex:');
console.log(Buffer.from(line1466).toString('hex'));
