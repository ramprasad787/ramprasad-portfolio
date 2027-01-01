// Public site details. No email address or phone number belongs in this file:
// everything here is shipped to the browser.
export const site = {
  name: 'Ramprasad V',
  designation: 'Aspiring Software Engineer',
  tagline:
    'B.Tech Information Technology student focused on software development, full-stack engineering and building practical web applications.',
  linkedin: 'https://www.linkedin.com/in/ramprasad-v-7aa432298/',
  location: 'Chennai, Tamil Nadu, India',
  locationShort: 'Chennai, India',
  resume: '/documents/Ramprasad_V_Resume.pdf',
  resumeFileName: 'Ramprasad_V_Resume.pdf',
  resumePages: ['/images/resume/resume-page-1.webp'],
  college: 'Velammal Engineering College, Chennai',
  graduation: '2028',
} as const

export const web3forms = {
  endpoint: 'https://api.web3forms.com/submit',
  // A Web3Forms access key is designed to be public: it ships in the browser bundle and is NOT a secret.
  accessKey: import.meta.env.VITE_WEB3FORMS_KEY || '207853db-e8ca-4fe6-96b7-f3b58df6953d',
}
