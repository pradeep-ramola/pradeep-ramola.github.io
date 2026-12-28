export interface Experience {
  id: string;
  company: string;
  position: string;
  startDate: string;
  endDate: string;
  description: string[];
  technologies: string[];
}

export const experience: Experience[] = [
  {
    id: 'ub-ora',
    company: 'University at Buffalo, Office of Research Advancement',
    position: 'Research Software Engineer, Agentic AI and Data Systems',
    startDate: 'September 2026',
    endDate: 'Present',
    description: [],
    technologies: [],
  },
  {
    id: 'nec',
    company: 'NEC Software Solutions',
    position: 'Full Stack Software Engineer',
    startDate: 'June 2021',
    endDate: 'July 2025',
    description: [
      'Cut batch workflows that process 10,000+ records a day from 3 days to 5 hours',
      'Led a leave management system for 20,000+ employees, from first design to release',
      'Built CSV and Excel export tools for 50,000+ officers across 20+ UK police forces',
      'Led CARM upgrades from 4.3 to 5.3 and 5.6, refactoring 40K+ lines of scheduling logic and resolving 100+ critical bugs',
      'Resolved 30+ high-priority production incidents and reduced time to resolution by 20%',
      'Integrated CI/CD pipelines that cut deployment effort by 40%',
      'Conducted 50+ code reviews and mentored 3 junior engineers',
    ],
    technologies: ['.NET Core', 'C#', 'Angular', 'Ext JS', 'SQL Server', 'PL/SQL', 'Azure', 'Docker'],
  },
];
