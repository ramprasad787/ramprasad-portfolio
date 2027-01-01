export interface EducationEntry {
  level: string
  institution: string
  period?: string
  score?: string
}

export const education: EducationEntry[] = [
  { level: 'B.Tech – Information Technology', institution: 'Velammal Engineering College, Chennai', period: '2024 – 2028 (expected)' },
  { level: 'Higher Secondary Education – Class XII', institution: 'Vyasa Vidyalaya Matric Hr. Secondary School', score: '88%' },
  { level: 'Secondary Education – Class X', institution: 'Vyasa Vidyalaya Matric Hr. Secondary School', score: '94.8%' },
]
