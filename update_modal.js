const fs = require('fs');
let code = fs.readFileSync('src/components/LeadQualificationModal.tsx', 'utf8');

code = code.replace(
  /\/\/ 2\. Rate limiting check(.|\n)*?try \{/m,
  `// 2. Zod Validation
    const leadSchema = z.object({
      name: z.string().min(2, "Name must be at least 2 characters").max(100),
      email: z.string().email("Invalid email address"),
      companyName: z.string().min(2, "Company Name is required").max(150),
      phone: z.string().max(20).optional(),
      websiteUrl: z.string().max(200).optional()
    });

    try {`
);

code = code.replace(
  /localStorage\.setItem\('last_lead_submit', Date\.now\(\)\.toString\(\)\);\n/m,
  ''
);

code = code.replace(
  /\/\/ 2\. Automatically dispatch WhatsApp message(.|\n)*?1200\);\n/m,
  ''
);

fs.writeFileSync('src/components/LeadQualificationModal.tsx', code);
