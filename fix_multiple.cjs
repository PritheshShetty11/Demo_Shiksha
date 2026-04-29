const fs = require('fs');
const content = fs.readFileSync('src/i18n/lessons.ts', 'utf8');
let lines = content.split('\n');

// 1. Remove double brace
for (let i = 0; i < lines.length - 1; i++) {
  if (lines[i].trim() === '{' && lines[i+1].trim() === '{') {
     console.log(`Found double brace at line ${i+1}`);
     lines.splice(i, 1);
     break;
  }
}

// 2. Remove duplicate env-int-1 (mislabeled)
let foundCount = 0;
for (let i = 0; i < lines.length; i++) {
  if (lines[i].includes("### बढ़ता तापमान: एक बड़ी चुनौती")) {
    foundCount++;
    if (foundCount === 2) {
       console.log(`Found duplicate env-int-1 content at line ${i+1}`);
       let start = i;
       while (start > 0 && lines[start].trim() !== '{') start--;
       let end = i;
       while (end < lines.length && lines[end].trim() !== '},') end++;
       console.log(`Removing lines ${start+1} to ${end+1}`);
       lines.splice(start, end - start + 1);
       break;
    }
  }
}

// 3. Fix broken bio-int-1
for (let i = 0; i < lines.length; i++) {
  if (lines[i].includes('क्त परिसंचरण",')) {
    console.log(`Found broken bio-int-1 at line ${i+1}`);
    lines[i] = `    {
      id: "bio-int-1",
      title: "रक्त परिसंचरण (Blood Circulation)",`;
    break;
  }
}

fs.writeFileSync('src/i18n/lessons.ts', lines.join('\n'));
console.log('Applied multiple fixes');
