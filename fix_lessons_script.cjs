const fs = require('fs');
const content = fs.readFileSync('src/i18n/lessons.ts', 'utf8');
const lines = content.split('\n');

const env_int_1_lesson = `    {
      id: "env-int-1",
      title: "जलवायु परिवर्तन (Climate Change)",
      subject: "पर्यावरण",
      subjectId: "env",
      difficulty: "Intermediate",
      description: "ग्रीनहाउस प्रभाव और पृथ्वी के बढ़ते तापमान को समझें।",
      content: \`
### बढ़ता तापमान: एक बड़ी चुनौती
जलवायु परिवर्तन का मुख्य कारण 'ग्रीनहाउस गैसों' (जैसे CO2) की बढ़ती मात्रा है। ये गैसें सूरज की गर्मी को सोख लेती हैं और पृथ्वी को गर्म कर देती हैं।

**ग्लोबल वार्मिंग के प्रभाव**
बर्फ का पिघलना, समुद्र का जलस्तर बढ़ना और मौसम का बिगड़ना। हम सौर ऊर्जा और कम प्रदूषण वाले साधनों को अपनाकर इसे रोक सकते हैं।
      \`,
      quiz: {
        question: "ग्लोबल वार्मिंग के लिए सबसे अधिक जिम्मेदार गैस कौन सी है?",
        options: ["ऑक्सीजन", "नाइट्रोजन", "कार्बन डाइऑक्साइड", "हीलियम"],
        correctAnswer: "कार्बन डाइऑक्साइड",
        explanation: "कार्बन डाइऑक्साइड गर्मी को पृथ्वी के वातावरण में कैद कर लेती है।"
      }
    },`;

// Replace lines indices 1465 to 1468 (which are lines 1466 to 1469)
// lines[1465] is 1466
// lines[1466] is 1467
// lines[1467] is 1468
// lines[1468] is 1469
lines.splice(1465, 4, env_int_1_lesson, "    {");

fs.writeFileSync('src/i18n/lessons.ts', lines.join('\n'));
console.log('Fixed lessons.ts');
