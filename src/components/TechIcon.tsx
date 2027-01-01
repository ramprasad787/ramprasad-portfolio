import { Braces, Cloud, Code2, Database, Monitor, Sigma, Workflow, type LucideIcon } from 'lucide-react'
import {
  siC, siCplusplus, siCss, siExpress, siGit, siGithub, siHtml5, siJavascript, siJupyter, siLinux, siMongodb,
  siMysql, siNodedotjs, siNumpy, siPandas, siPostman, siPython, siReact, type SimpleIcon,
} from 'simple-icons'
import { javaPath } from './javaIcon'

const brands: Record<string, SimpleIcon> = {
   Python: siPython, C: siC, 'C++': siCplusplus, JavaScript: siJavascript, HTML5: siHtml5, CSS3: siCss,
  'React.js': siReact, 'Node.js': siNodedotjs, 'Express.js': siExpress, MySQL: siMysql, MongoDB: siMongodb,
  'MongoDB Atlas': siMongodb, 'MySQL Workbench': siMysql, Pandas: siPandas, NumPy: siNumpy, Postman: siPostman,
  'Jupyter Notebook': siJupyter, Git: siGit, GitHub: siGithub, Linux: siLinux,
}

// Neutral glyphs for concepts, and for products whose logos the icon set does not distribute.
const generic: Record<string, LucideIcon> = {
  SQL: Database, 'REST APIs': Workflow, 'Data Structures and Algorithms': Braces, 'Object-Oriented Programming': Braces,
  'Database Management Systems': Database, 'Operating Systems': Monitor, 'Basic Machine Learning': Sigma,
  'Data Analysis': Sigma, 'Visual Studio Code': Code2, AWS: Cloud, Windows: Monitor,
}

export function TechIcon({ name }: { name: string }) {
  if (name === 'Java')
    return (
      <svg className="tech__icon" viewBox="0 0 128 128" aria-hidden="true" style={{ '--brand': '#e32c2e' } as React.CSSProperties}>
        <path d={javaPath} />
      </svg>
    )
  const brand = brands[name]
  if (brand)
    return (
      <svg className="tech__icon" viewBox="0 0 24 24" aria-hidden="true" style={{ '--brand': `#${brand.hex}` } as React.CSSProperties}>
        <path d={brand.path} />
      </svg>
    )
  const Glyph = generic[name] ?? Code2
  return <Glyph className="tech__glyph" size={20} aria-hidden="true" />
}
