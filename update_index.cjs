const fs = require('fs');
let code = fs.readFileSync('index.html', 'utf8');

code = code.replace(/<meta http-equiv="Content-Security-Policy"[^>]+>/, '<meta http-equiv="Content-Security-Policy" content="default-src \'self\' https: data: blob: \'unsafe-inline\' \'unsafe-eval\';">');
code = code.replace(/<meta http-equiv="X-Frame-Options"[^>]+>\n\s*/, '');

fs.writeFileSync('index.html', code);
