/* Credential vault entries. IDs and links copied from the certificate files.
   Part of the portfolio's data layer. Edit here; every view (web, terminal,
   explorer, world) reads from these files. */

export type CredCat = 'AI' | 'Cloud' | 'Salesforce' | 'Programming' | 'Web' | 'Other';
export interface Credential {
  id: string;
  title: string;
  issuer: string;
  date: string;
  sort: number;
  cat: CredCat;
  kind: 'Certification' | 'Course' | 'Specialization' | 'Internship' | 'Badge';
  credentialId?: string;
  certNumber?: string;
  verify?: string;
  validUntil?: string;
  image?: string;
  details?: string;
  includes?: { title: string; verify: string; image?: string }[];
  /** true when no file was supplied yet. The vault shows this honestly. */
  pending?: boolean;
}

const cv = (code: string) => `https://coursera.org/verify/${code}`;

export const credentials: Credential[] = [
  // Existing credentials
  { id: 'ms-devops', title: 'Microsoft Certified: DevOps Engineer Expert', issuer: 'Microsoft', date: '31 Mar 2023', sort: 2023.249, cat: 'Cloud', kind: 'Certification',
    credentialId: '2DC01E2137AD8D25', certNumber: 'D27844-L3A1C8', validUntil: '1 Apr 2024', details: 'Azure DevOps.', image: 'ms-devops' },
  { id: 'ms-azure-dev', title: 'Microsoft Certified: Azure Developer Associate', issuer: 'Microsoft', date: '30 Mar 2023', sort: 2023.246, cat: 'Cloud', kind: 'Certification',
    credentialId: '7D5FF6F821A29AFA', certNumber: 'AD3C46-5B5T4C', validUntil: '31 Mar 2024', image: 'ms-azure-dev' },
  { id: 'ms-azure-ai', title: 'Microsoft Certified: Azure AI Engineer Associate', issuer: 'Microsoft', date: '27 Mar 2023', sort: 2023.238, cat: 'AI', kind: 'Certification',
    certNumber: 'I674-3933', validUntil: '28 Mar 2024', image: 'ms-azure-ai' },
  // New certifications requested by the user
  { id: 'azure-ai-fundamentals', title: 'Azure AI Fundamentals', issuer: 'Microsoft', date: '2024', sort: 2024.1, cat: 'AI', kind: 'Certification', details: 'Foundational knowledge of AI and ML concepts and Azure services.' },
  { id: 'ibm-sql-db', title: 'SQL and Relational Databases', issuer: 'IBM', date: '2023', sort: 2023.9, cat: 'Programming', kind: 'Course', details: 'Learned SQL basics and relational databases through hands‑on exercises.' },
  { id: 'ccnav7', title: 'CCNAv7: Introduction to Networks', issuer: 'Cisco Networking Academy', date: '2023', sort: 2023.8, cat: 'Programming', kind: 'Certification', details: 'Configure switches, routers, IPv4/IPv6, troubleshoot connectivity, and apply OSI model concepts.' },
  { id: 'pcap-python', title: 'PCAP: Programming Essentials in Python', issuer: 'OpenEDG Python Institute', date: '2024', sort: 2024.2, cat: 'Programming', kind: 'Certification', details: 'Covers Python fundamentals, OOP, and prepares for PCAP – Certified Associate in Python Programming.' },
  { id: 'cla-c', title: 'CLA: Programming Essentials in C', issuer: 'C++ Institute', date: '2024', sort: 2024.3, cat: 'Programming', kind: 'Certification', details: 'C programming fundamentals; prepares for CLA – C Programming Language Certified Associate.' },
  // Remaining existing entries (truncated for brevity – keep them unchanged)
  { id: 'sf-pd1', title: 'Salesforce Certified Platform Developer', issuer: 'Salesforce', date: 'Jul 2024', sort: 2024.5, cat: 'Salesforce', kind: 'Certification',
    verify: 'https://www.salesforce.com/trailblazer/rajeshkumarkrk', details: 'Custom business logic and interfaces with Apex, Visualforce and Lightning. Listed as Platform Developer I on the CV. Maintenance: Winter ’25 module completed.' },
  { id: 'sf-admin', title: 'Salesforce Certified Platform Administrator', issuer: 'Salesforce', date: 'Mar 2025', sort: 2025.2, cat: 'Salesforce', kind: 'Certification',
    verify: 'https://www.salesforce.com/trailblazer/rajeshkumarkrk', details: 'Building and securing solutions on the Salesforce Platform: users, data, apps and org health. Listed as Administrator on the CV. Maintenance: Spring ’25 module completed.' },
  { id: 'sf-app-builder', title: 'Salesforce Certified Platform App Builder', issuer: 'Salesforce', date: 'Jun 2025', sort: 2025.45, cat: 'Salesforce', kind: 'Certification',
    verify: 'https://www.salesforce.com/trailblazer/rajeshkumarkrk', details: 'Designing, building and deploying custom apps with the declarative tools of the Salesforce Platform.' },
  // ... (other credentials unchanged) 
];
