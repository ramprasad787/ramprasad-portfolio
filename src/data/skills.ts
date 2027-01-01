export interface SkillGroup {
  id: string
  title: string
  note?: string
  items: string[]
}

export const skillGroups: SkillGroup[] = [
  { id: 'lang', title: 'Programming Languages', items: ['Java', 'Python', 'C', 'C++', 'JavaScript'] },
  { id: 'front', title: 'Frontend', items: ['HTML5', 'CSS3', 'JavaScript', 'React.js'] },
  { id: 'back', title: 'Backend', items: ['Node.js', 'Express.js', 'REST APIs'] },
  { id: 'db', title: 'Databases', items: ['MySQL', 'MongoDB', 'SQL'] },
  {
    id: 'cs',
    title: 'Core Computer Science',
    items: ['Data Structures and Algorithms', 'Object-Oriented Programming', 'Database Management Systems', 'Operating Systems'],
  },
  {
    id: 'tools',
    title: 'Tools and Technologies',
    items: ['Visual Studio Code', 'Git', 'GitHub', 'Postman', 'MongoDB Atlas', 'MySQL Workbench', 'Jupyter Notebook', 'AWS', 'Windows', 'Linux', 'Pandas', 'NumPy', 'Basic Machine Learning', 'Data Analysis'],
  },
]
