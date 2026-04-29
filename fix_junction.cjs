const fs = require('fs');
const content = fs.readFileSync('src/i18n/lessons.ts', 'utf8');
const lines = content.split('\n');

const env_int_3_fixed = `    {
      id: "env-int-3",
      title: "अक्षय ऊर्जा (Renewable Energy)",
      subject: "पर्यावरण",
      subjectId: "env",
      difficulty: "Intermediate",
      description: "सूरज, हवा और पानी से बिजली बनाना।",
      content: \`
### कभी न खत्म होने वाली ऊर्जा
कोयला और तेल सीमित हैं, लेकिन धूप और हवा हमेशा रहेंगी।

**प्रमुख स्रोत**
सौर ऊर्जा, पवन ऊर्जा और जल विद्युत (Hydropower)। ये पर्यावरण के लिए सुरक्षित हैं क्योंकि इनसे प्रदूषण नहीं होता।
      \`,
      quiz: {
        question: "इनमें से कौन सा ऊर्जा का अक्षय (न खत्म होने वाला) स्रोत है?",
        options: ["कोयला", "पेट्रोल", "सौर ऊर्जा", "प्राकृतिक गैस"],
        correctAnswer: "सौर ऊर्जा",
        explanation: "सूर्य की ऊर्जा कभी खत्म नहीं होगी, इसलिए इसे अक्षय ऊर्जा कहते हैं।"
      }
    },
    {`;

// indices are 0-indexed. Line 1782 is index 1781.
// We want to replace from line 1782 (index 1781) to line 1792 (index 1791).
// Number of lines = 1791 - 1781 + 1 = 11.
lines.splice(1781, 11, env_int_3_fixed);

fs.writeFileSync('src/i18n/lessons.ts', lines.join('\n'));
console.log('Fixed junction at index 1781 (line 1782)');
