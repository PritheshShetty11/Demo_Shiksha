const fs = require('fs');
const content = fs.readFileSync('src/i18n/lessons.ts');
const str = content.toString('utf8');

const regex = /\uFFFD/g;
let match;
while ((match = regex.exec(str)) !== null) {
  const index = match.index;
  const line = str.substring(0, index).split('\n').length;
  console.log(`Found corrupted char at line ${line}, index ${index}`);
}
