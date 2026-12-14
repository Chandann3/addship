const fs = require('fs');
let code = fs.readFileSync('src/components/LeadQualificationModal.tsx', 'utf8');

// Remove botField usage
code = code.replace(
  /    \/\/ 1\. Honeypot check\n\s*if \(botField\) \{\n\s*\/\/ Silently fail for bots\n\s*setIsSubmitted\(true\);\n\s*return;\n\s*\}/m,
  ''
);

// Remove botField state
code = code.replace(
  /const \[botField, setBotField\] = useState\(''\); \/\/ honeypot\n/m,
  ''
);

// Remove botField HTML
const botHtmlRegex = /\{\/\* Security: Honeypot \*\/\}\n\s*<div style=\{\{ display: 'none' \}\}>\n\s*<input type="text" name="bot_field" value=\{botField\} onChange=\{e => setBotField\(e\.target\.value\)\} \/>\n\s*<\/div>\n\n/m;
code = code.replace(botHtmlRegex, '');

fs.writeFileSync('src/components/LeadQualificationModal.tsx', code);
