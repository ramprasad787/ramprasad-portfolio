/**
 * Every value was read from the certificate file itself.
 * `verifyUrl` is only set when the certificate prints, links or QR-encodes it — never invented.
 * Thumbnails: /certificates/previews/<id>.webp, large previews: /certificates/large/<id>.webp
 */
export const categories = [
  { id: 'ai', label: 'Artificial Intelligence & Machine Learning', short: 'AI & ML' },
  { id: 'dev', label: 'Programming & Software Development', short: 'Programming' },
  { id: 'cloud', label: 'Cloud, Databases & Developer Technologies', short: 'Cloud & Databases' },
  { id: 'ms', label: 'Microsoft & Productivity Technologies', short: 'Microsoft' },
  { id: 'data', label: 'Data Science & Analytics', short: 'Data Science' },
  { id: 'pro', label: 'Professional Development & Other Technical Certifications', short: 'Professional & Other' },
] as const

export type CategoryId = (typeof categories)[number]['id']

export interface Certificate {
  id: string
  title: string
  issuer: string
  category: CategoryId
  date?: string
  /** Original certificate file. */
  file: string
  credentialId?: string
  idLabel?: string
  verifyUrl?: string
  note?: string
}

/** The first FEATURED_COUNT entries are the ones shown before "Show all". */
export const FEATURED_COUNT = 6

export const certificates: Certificate[] = [
  { id: 'google-ai-essentials-coursera', title: 'Google AI Essentials (Specialization)', issuer: 'Google · Coursera', category: 'ai', date: 'Jun 16, 2026', file: '/certificates/top/google-ai-essentials-coursera.pdf', credentialId: 'IQI8AJ75IYM1', idLabel: 'Credential ID', verifyUrl: 'https://coursera.org/verify/specialization/IQI8AJ75IYM1', note: 'Five-course specialization.' },
  { id: 'mongodb-building-rag-apps', title: 'Building RAG Apps Using MongoDB', issuer: 'MongoDB', category: 'cloud', date: 'Jul 11, 2026', file: '/certificates/top/mongodb-building-rag-apps.pdf', verifyUrl: 'https://www.credly.com/badges/118f614c-264b-4747-84f6-925a20299c77' },
  { id: 'nptel-introduction-to-internet-of-things', title: 'Introduction to Internet of Things', issuer: 'NPTEL · IIT Kharagpur', category: 'cloud', date: 'Jul – Oct 2026', file: '/certificates/top/nptel-introduction-to-internet-of-things.jpg', credentialId: 'NPTEL26CS161S485019041', idLabel: 'Roll number', verifyUrl: 'https://nptel.ac.in/verify/NOC-AJ27-8B4P-N1WPG', note: 'Elite certificate, consolidated score 86% (12-week course).' },
  { id: 'mongodb-building-ai-agents', title: 'Building AI Agents with MongoDB', issuer: 'MongoDB', category: 'cloud', date: 'Jul 11, 2026', file: '/certificates/top/mongodb-building-ai-agents.pdf', verifyUrl: 'https://www.credly.com/badges/1397b573-2dd1-4569-8248-1770acea3128' },
  { id: 'claude-academy-introduction-to-mcp', title: 'Introduction to Model Context Protocol', issuer: 'Claude Academy · Anthropic', category: 'dev', date: 'Dec 3, 2026', file: '/certificates/top/claude-academy-introduction-to-mcp.pdf', verifyUrl: 'https://academy.claude.com/verify/5c2dcb270288c1e9f3e593db2de3540d' },
  { id: 'mathworks-image-processing-onramp', title: 'Image Processing Onramp', issuer: 'MathWorks', category: 'data', date: 'Sep 8, 2026', file: '/certificates/top/mathworks-image-processing-onramp.pdf', note: '100% of the self-paced course completed.' },
  { id: 'mongodb-ai-powered-search-vector-search', title: 'Building AI-Powered Search with MongoDB Vector Search', issuer: 'MongoDB', category: 'cloud', date: 'Jul 11, 2026', file: '/certificates/top/mongodb-ai-powered-search-vector-search.pdf', verifyUrl: 'https://www.credly.com/badges/bf052888-143d-4735-8897-39d5c2987602' },
  { id: 'mongodb-relational-to-document-model', title: 'From Relational Model (SQL) to MongoDB’s Document Model', issuer: 'MongoDB', category: 'cloud', date: 'Sep 7, 2026', file: '/certificates/top/mongodb-relational-to-document-model.pdf', verifyUrl: 'https://www.credly.com/badges/1ef7e30e-a825-49e1-b9fe-33e0499feed2' },
  { id: 'mongodb-basics-for-students', title: 'MongoDB Basics for Students', issuer: 'MongoDB', category: 'cloud', date: 'Jun 30, 2025', file: '/certificates/additional/mongodb-basics-for-students.pdf', verifyUrl: 'https://www.credly.com/badges/4d700af6-3ae6-4348-9adf-a3839254bee4' },
  { id: 'google-cloud-create-first-gemini-enterprise-application', title: 'Create Your First Gemini Enterprise Application', issuer: 'Google Cloud', category: 'cloud', file: '/certificates/additional/google-cloud-create-first-gemini-enterprise-application.jpg', note: 'Introductory skill badge.' },
  { id: 'hpe-networking-technology-foundations', title: 'Networking Technology Foundations', issuer: 'HPE Networking Education Services', category: 'cloud', date: 'Oct 10, 2026', file: '/certificates/top/hpe-networking-technology-foundations.pdf' },
  { id: 'mongodb-ai-and-innovation-resilient-ai-strategy', title: 'AI and Innovation: How MongoDB Enables a Resilient AI Strategy', issuer: 'MongoDB', category: 'ai', date: 'Jul 11, 2026', file: '/certificates/additional/mongodb-ai-and-innovation-resilient-ai-strategy.pdf', verifyUrl: 'https://www.credly.com/go/MR7BsKff' },
  { id: 'google-introduction-to-ai-coursera', title: 'Introduction to AI', issuer: 'Google · Coursera', category: 'ai', date: 'Jun 16, 2026', file: '/certificates/additional/google-introduction-to-ai-coursera.pdf', credentialId: '1ODEHQV28273', idLabel: 'Credential ID', verifyUrl: 'https://coursera.org/verify/1ODEHQV28273' },
  { id: 'google-maximize-productivity-with-ai-tools-coursera', title: 'Maximize Productivity With AI Tools', issuer: 'Google · Coursera', category: 'ai', date: 'Jun 16, 2026', file: '/certificates/additional/google-maximize-productivity-with-ai-tools-coursera.pdf', credentialId: '03ALN8QN16ND', idLabel: 'Credential ID', verifyUrl: 'https://coursera.org/verify/03ALN8QN16ND' },
  { id: 'google-discover-the-art-of-prompting-coursera', title: 'Discover the Art of Prompting', issuer: 'Google · Coursera', category: 'ai', date: 'Jun 16, 2026', file: '/certificates/additional/google-discover-the-art-of-prompting-coursera.pdf', credentialId: '3EXNEL8GDKKG', idLabel: 'Credential ID', verifyUrl: 'https://coursera.org/verify/3EXNEL8GDKKG' },
  { id: 'google-use-ai-responsibly-coursera', title: 'Use AI Responsibly', issuer: 'Google · Coursera', category: 'ai', date: 'Jun 16, 2026', file: '/certificates/additional/google-use-ai-responsibly-coursera.pdf', credentialId: '7WYLJ4HJQV2A', idLabel: 'Credential ID', verifyUrl: 'https://coursera.org/verify/7WYLJ4HJQV2A' },
  { id: 'google-stay-ahead-of-the-ai-curve-coursera', title: 'Stay Ahead of the AI Curve', issuer: 'Google · Coursera', category: 'ai', date: 'Jun 16, 2026', file: '/certificates/additional/google-stay-ahead-of-the-ai-curve-coursera.pdf', credentialId: 'ML9QVV5AD9YN', idLabel: 'Credential ID', verifyUrl: 'https://coursera.org/verify/ML9QVV5AD9YN' },
  { id: 'claude-academy-claude-101', title: 'Claude 101', issuer: 'Claude Academy · Anthropic', category: 'ai', date: 'Dec 3, 2026', file: '/certificates/additional/claude-academy-claude-101.pdf', verifyUrl: 'https://academy.claude.com/verify/aaa936acbc39da9a8919d514d1ce5dff' },
  { id: 'cognizant-agent-academy-agent-foundations', title: 'Agent Foundations (Agent Academy)', issuer: 'Cognizant AI Lab', category: 'ai', date: 'Dec 3, 2026', file: '/certificates/additional/cognizant-agent-academy-agent-foundations.jpg' },
  { id: 'claude-academy-mcp-advanced-topics', title: 'Model Context Protocol: Advanced Topics', issuer: 'Claude Academy · Anthropic', category: 'dev', date: 'Dec 3, 2026', file: '/certificates/additional/claude-academy-mcp-advanced-topics.pdf', verifyUrl: 'https://academy.claude.com/verify/e1d351a2d79e687c199c6ea4e951cfc7' },
  { id: 'microsoft-365-copilot-agents', title: 'Enhance your productivity with prebuilt Microsoft 365 Copilot agents', issuer: 'Microsoft Learn', category: 'ms', date: 'Sep 7, 2026', file: '/certificates/top/microsoft-365-copilot-agents.pdf' },
  { id: 'microsoft-boost-productivity-with-copilot', title: 'Boost your productivity with Microsoft Copilot', issuer: 'Microsoft Learn', category: 'ms', date: 'Sep 7, 2026', file: '/certificates/additional/microsoft-boost-productivity-with-copilot.pdf' },
  { id: 'microsoft-get-started-with-copilot', title: 'Get started with Microsoft Copilot', issuer: 'Microsoft Learn', category: 'ms', date: 'Sep 7, 2026', file: '/certificates/additional/microsoft-get-started-with-copilot.pdf' },
  { id: 'microsoft-get-started-with-copilot-learnathon-2026', title: 'Learnathon 2026: Get started with Microsoft Copilot', issuer: 'Microsoft Learn', category: 'ms', date: 'Sep 7, 2026', file: '/certificates/additional/microsoft-get-started-with-copilot-learnathon-2026.pdf' },
  { id: 'nptel-air-pollution-and-control', title: 'Air Pollution and Control', issuer: 'NPTEL · IIT Roorkee', category: 'pro', date: 'Jan – Apr 2026', file: '/certificates/additional/nptel-air-pollution-and-control.pdf', credentialId: 'NPTEL26CE74S750302813', idLabel: 'Roll number', verifyUrl: 'https://nptel.ac.in/noc/E_Certificate/NOC26CE74S75030281304800140', note: 'Elite certificate, consolidated score 73% (12-week course).' },
  { id: 'tcs-ion-career-edge-young-professional', title: 'TCS iON Career Edge – Young Professional', issuer: 'TCS iON', category: 'pro', date: 'Dec 12, 2026', file: '/certificates/additional/tcs-ion-career-edge-young-professional.pdf', credentialId: '272697-34509719-1016', idLabel: 'Certificate ID', verifyUrl: 'https://www.tcsion.com/LX/ecertificate/verification?id=80689432-5090-685161-9' },
  { id: 'wadhwani-self-presentation', title: 'Self-Presentation', issuer: 'Wadhwani Foundation', category: 'pro', date: 'Sep 11, 2026', file: '/certificates/additional/wadhwani-self-presentation.pdf', credentialId: '6aa39187864cd14f69c37df3', idLabel: 'Credential ID', verifyUrl: 'https://web.certificate.wfglobal.org/en/certificate?certificateId=6aa39187864cd14f69c37df3', note: '2 hours of self-paced training.' },
  { id: 'wadhwani-effective-speaking-and-listening-skills', title: 'Effective Speaking and Listening Skills', issuer: 'Wadhwani Foundation', category: 'pro', date: 'Sep 11, 2026', file: '/certificates/additional/wadhwani-effective-speaking-and-listening-skills.pdf', credentialId: '6aa3a062864cd14f69c481b1', idLabel: 'Credential ID', verifyUrl: 'https://web.certificate.wfglobal.org/en/certificate?certificateId=6aa3a062864cd14f69c481b1', note: '4 hours of self-paced training.' },
  { id: 'wadhwani-professionalism', title: 'Professionalism', issuer: 'Wadhwani Foundation', category: 'pro', date: 'Sep 11, 2026', file: '/certificates/additional/wadhwani-professionalism.pdf', credentialId: '6aa3a3a4864cd14f69c4b685', idLabel: 'Credential ID', verifyUrl: 'https://web.certificate.wfglobal.org/en/certificate?certificateId=6aa3a3a4864cd14f69c4b685', note: '6 hours of self-paced training.' },
  { id: 'wadhwani-problem-solving-and-innovation', title: 'Problem Solving & Innovation', issuer: 'Wadhwani Foundation', category: 'pro', date: 'Sep 11, 2026', file: '/certificates/additional/wadhwani-problem-solving-and-innovation.pdf', credentialId: '6aa3a58c864cd14f69c4d351', idLabel: 'Credential ID', verifyUrl: 'https://web.certificate.wfglobal.org/en/certificate?certificateId=6aa3a58c864cd14f69c4d351', note: '4 hours of self-paced training.' },
  { id: 'wadhwani-interpersonal-skills', title: 'Interpersonal Skills', issuer: 'Wadhwani Foundation', category: 'pro', date: 'Sep 11, 2026', file: '/certificates/additional/wadhwani-interpersonal-skills.pdf', credentialId: '6aa3a75a864cd14f69c4eeb3', idLabel: 'Credential ID', verifyUrl: 'https://web.certificate.wfglobal.org/en/certificate?certificateId=6aa3a75a864cd14f69c4eeb3', note: '6 hours of self-paced training.' },
  { id: 'wadhwani-self-management', title: 'Self-Management', issuer: 'Wadhwani Foundation', category: 'pro', date: 'Sep 14, 2026', file: '/certificates/additional/wadhwani-self-management.pdf', credentialId: '6aa77ef5864cd14f69d39e0b', idLabel: 'Credential ID', verifyUrl: 'https://web.certificate.wfglobal.org/en/certificate?certificateId=6aa77ef5864cd14f69d39e0b', note: '5 hours of self-paced training.' },
  { id: 'hcl-guvi-star-participation', title: 'HCL GUVI STaR (Scholarship Test and Rewards) – Participation', issuer: 'HCL GUVI', category: 'pro', date: 'Jun 20–21, 2026', file: '/certificates/additional/hcl-guvi-star-participation.jpg', credentialId: '72q81BK378Y2Z5cou1', idLabel: 'Credential ID', note: 'Certificate of participation.' },
  { id: 'aero-knotz-industrial-visit-robotics-drones', title: 'Industrial Visit: Robotics and Drone Technology', issuer: 'Aero Knotz Drones India', category: 'pro', date: 'Sep 30, 2025', file: '/certificates/additional/aero-knotz-industrial-visit-robotics-drones.pdf', note: 'Certificate of appreciation for an industrial visit.' },
]
