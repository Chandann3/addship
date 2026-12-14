const fs = require('fs');
let code = fs.readFileSync('src/components/IndustriesSection.tsx', 'utf8');

code = code.replace(
  /className="grid grid-cols-2 sm:grid-cols-4 gap-3\.5 mb-12"/g,
  'className="flex flex-wrap justify-center gap-3.5 mb-12"'
);

fs.writeFileSync('src/components/IndustriesSection.tsx', code);
