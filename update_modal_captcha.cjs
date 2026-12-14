const fs = require('fs');
let code = fs.readFileSync('src/components/LeadQualificationModal.tsx', 'utf8');

// Remove captcha checking in button
code = code.replace(
  /disabled=\{\!name\.trim\(\) \|\| \!email\.trim\(\) \|\| \!userCaptcha\.trim\(\)\}/g,
  'disabled={!name.trim() || !email.trim()}'
);

// Remove captcha state variables
code = code.replace(
  /const \[captchaNum1, setCaptchaNum1\] = useState\(0\);\n\s*const \[captchaNum2, setCaptchaNum2\] = useState\(0\);\n\s*const \[userCaptcha, setUserCaptcha\] = useState\(''\);\n/m,
  ''
);

code = code.replace(
  /React\.useEffect\(\(\) => \{\n\s*setCaptchaNum1\(Math\.floor\(Math\.random\(\) \* 10\) \+ 1\);\n\s*setCaptchaNum2\(Math\.floor\(Math\.random\(\) \* 10\) \+ 1\);\n\s*\}, \[isOpen\]\);\n/m,
  ''
);

// Remove the HTML for the math captcha
const captchaHtmlRegex = /\{\/\* Security: Math Captcha \*\/\}(.|\n)*?<\/div>\n\n\s*\{errorMsg/m;
code = code.replace(captchaHtmlRegex, '{errorMsg');

fs.writeFileSync('src/components/LeadQualificationModal.tsx', code);
