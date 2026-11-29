/* Education: B.Tech degree and academic background.
   Part of the portfolio's data layer. Edit here; every view (web, terminal,
   explorer, world) reads from these files. */

export interface BTechEducation {
  degree: string;
  school: string;
  place: string;
  period: string;
  specialisation: string;
  gpa: string;
  rank: string;
  coursework: string[];
}

export const btech: BTechEducation = {
  degree: 'B.Tech, Artificial Intelligence and Data Science',
  school: 'Seshadri Rao Gudlavallu Engineering College',
  place: 'Gudlavalleru, Andhra Pradesh, India',
  period: '2020 – 2024',
  specialisation: 'Artificial Intelligence, Data Science and emerging intelligent systems',
  gpa: 'Not specified',
  rank: 'Not specified',
  coursework: [
    'Artificial intelligence',
    'Data science',
    'Machine learning',
    'Deep learning',
    'Statistics and analytics',
    'Programming in Python & Java',
    'Data structures & algorithms',
    'Database management systems',
    'Big data analytics',
    'Natural language processing',
  ],
};
