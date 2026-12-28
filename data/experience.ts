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
    description: [
      'Building a monitoring system that tracks funding calls and research priorities at federal agencies, and flags what changed with a source and date for every item',
      'Turning those changes into a short weekly brief for university research leaders, with a clear line between what is automated and what a person still verifies',
      'Built interactive dashboards that map research award collaboration across UB schools and departments from FY2021 to FY2026, with each award counted once in the totals',
    ],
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
