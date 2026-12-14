const { z } = require('zod');

const leadSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters").max(100),
  email: z.string().email("Invalid email address"),
  companyName: z.string().min(2, "Company Name is required").max(150),
  phone: z.string().max(20).optional(),
  websiteUrl: z.string().max(200).optional()
});

try {
  leadSchema.parse({
    name: 'Anirudha',
    email: 'test@example.com',
    companyName: 'Adship',
    phone: '',
    websiteUrl: ''
  });
  console.log('Passed!');
} catch (e) {
  console.log(e.errors);
}
