const fs = require('fs');
let code = fs.readFileSync('src/data/industries.ts', 'utf8');

const gymData = `  {
    id: 'fitness',
    name: 'Gym & Fitness Centers',
    iconName: 'Activity', // Activity icon works well here
    title: 'Performance Marketing for Gyms & Fitness Centers',
    heroDesc: 'Skyrocket your gym memberships, fill up personal training slots, and build a loyal fitness community with hyper-local ad strategies.',
    commonChallenges: [
      'High member churn rate and low retention',
      'Difficulty standing out against local franchise gyms',
      'Ineffective offer structures that attract bargain hunters instead of loyal members'
    ],
    servicesOffered: [
      'Hyper-Local Meta & Google Ads for Membership Leads',
      'Automated Lead Nurturing & SMS Follow-up Funnels',
      'High-Converting Landing Pages for Gym Trials',
      'Retargeting Campaigns for Cancelled Members'
    ],
    sampleResult: '320+ New Memberships · 28% Lower Cost Per Lead · 4x ROI on Ad Spend',
    faqs: [
      { question: 'How do you target potential gym members?', answer: 'We use hyper-local geo-targeting on Meta and Google, targeting individuals with fitness interests within a 5-10 mile radius of your gym.' }
    ]
  },
`;

code = code.replace(/export const dummy = 1;\n?/g, '');

code = code.replace(/];$/, gymData + '];');

fs.writeFileSync('src/data/industries.ts', code);
