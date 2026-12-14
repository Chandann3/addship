const fs = require('fs');

let content = fs.readFileSync('src/components/LeadQualificationModal.tsx', 'utf8');

// Add imports
content = content.replace("import { saveLeadToFirestore } from '../lib/firebase';", 
`import { saveLeadToFirestore } from '../lib/firebase';
import { z } from 'zod';`);

// Define Zod schema
const schemaStr = `
const leadSchema = z.object({
  name: z.string().min(2, "Name is required").max(100),
  email: z.string().email("Invalid email address"),
  phone: z.string().max(20).optional(),
  companyName: z.string().min(2, "Company Name is required").max(150),
  websiteUrl: z.string().max(200).optional(),
});
`;
content = content.replace("export const LeadQualificationModal", schemaStr + "\nexport const LeadQualificationModal");

fs.writeFileSync('src/components/LeadQualificationModal.tsx', content);
