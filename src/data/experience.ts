export interface Internship {
  organization: string
  role: string
  period: string
  status: 'Completed'
  description: string
  technologies: string[]
  outcomes: string[]
  programmeUrl: string
  /** Add the file paths (in /public) when you have them; the links appear only then. */
  certificateUrl?: string
  lorUrl?: string
}

export const internships: Internship[] = [
  {
    organization: 'RabTech Academy',
    role: 'Full Stack Web Development Intern',
    period: '30 November – 15 December 2026',
    status: 'Completed',
    description:
      'A remote, mentor-evaluated internship spanning accessibility, repository architecture and a deployment-focused capstone. I completed the required practical tasks, submitted verifiable work and met the recorded evaluation standards.',
    technologies: ['HTML5', 'CSS3', 'Responsive design', 'JavaScript ES6+', 'DOM', 'REST APIs', 'Node.js', 'Web accessibility', 'Deployment'],
    outcomes: [
      'Accessibility baselines and repository architecture',
      'Semantic HTML and accessible component structure',
      'Mobile-first responsive layouts with CSS Grid and Flexbox',
      'DOM programming and REST API integration in JavaScript',
      'Preparing a capstone for live deployment',
    ],
    lorUrl: '/documents/Ramprasad_V_RabTech_Letter_of_Recommendation.pdf',
    programmeUrl: 'https://rabtechacademy.in/web-development-internship',
  },
  {
    organization: 'InternCircle',
    role: 'Full Stack Web Development Intern',
    period: '27 November – 27 December 2026',
    status: 'Completed',
    description: 'A one-month, project-based virtual internship focused on practical implementation. All five assigned projects were approved by a reviewer.',
    technologies: ['HTML5', 'CSS3', 'JavaScript'],
    outcomes: [
      'Hands-on implementation with HTML5, CSS3 and JavaScript',
      'Turning assigned project briefs into working submissions',
      'Taking five projects through submission, review and approval',
    ],
    certificateUrl: '/documents/Ramprasad_V_InternCircle_Certificate.pdf',
    programmeUrl: 'https://www.interncircle.in/',
  },
]
