// All portfolio content lives here. Edit this file to update the site.
export const profile = {
  name: 'Hlulani Isaac Mathye',
  headline: 'Business Analyst | Software Tester | Data Analyst',
  tagline: 'Turning business challenges into practical technology solutions.',
  intro: 'I am an Informatics professional interested in business analysis, software quality assurance and data-driven problem-solving. I combine analytical thinking, technical knowledge and practical project experience to help develop effective information systems.',
  location: 'Kaalfontein, Midrand, Johannesburg, South Africa',
  email: 'Hlulaniisaac@gmail.com', // NOTE: your CV lists hlulaniisaac5@gmail.com - confirm which is correct
  phone: '073 091 9377', phoneHref: '+27730919377',
  whatsapp: '063 617 0680', whatsappHref: '27636170680',
  linkedin: 'https://www.linkedin.com/in/hlulani-isaac-mathye-b98b76263/',
  github: 'https://github.com/Hlulani-Mathye',
}
export const about = [
  'I am an emerging ICT professional with an academic foundation in Informatics from Tshwane University of Technology.',
  'My interests include Business Analysis, Software Testing, Data Analysis, Systems Analysis and Software Development.',
  'I have gained practical experience through the Informatics Community Engagement Programme (ICEP), where I participated in the development of the DigiFikile Learning Management System. My responsibilities involved requirements analysis, process modelling, test planning, test case development and functional software testing.',
  'I enjoy learning new technologies, collaborating with teams and understanding how information systems can improve business operations. My goal is to grow within the ICT industry, contribute to meaningful technology projects and keep developing my technical and analytical capabilities.',
]
export const skills = [
  { title: 'Programming & Databases', icon: 'Code2', items: ['Java', 'Python', 'SQL'] },
  { title: 'Business & Systems Analysis', icon: 'Workflow', items: ['Requirements Gathering', 'Requirements Validation', 'Business Process Analysis', 'Functional Decomposition', 'Activity Diagrams', 'Data Flow Diagrams', 'User Stories', 'Acceptance Criteria', 'User Journey Analysis'] },
  { title: 'Testing & Quality Assurance', icon: 'ShieldCheck', items: ['Test Planning', 'Test Strategy', 'Test Case Design', 'Functional Testing', 'System Testing', 'Integration Testing', 'User Acceptance Testing', 'Regression Testing', 'Defect Reporting'] },
  { title: 'Tools & Platforms', icon: 'Wrench', items: ['Visual Studio', 'GitHub', 'Figma', 'Microsoft Planner'] },
  { title: 'Methodologies', icon: 'RefreshCw', items: ['Agile', 'Scrum', 'Sprint Planning', 'Daily Stand-ups', 'Sprint Reviews', 'Retrospectives'] },
]
export const experience = {
  role: 'Software Testing / Business Analysis Intern',
  org: 'ICEP: Informatics Community Engagement Programme, Tshwane University of Technology',
  period: '01 July 2026 – 28 December 2026',
  type: 'Work Integrated Learning (WIL)',
  summary: "Participated in the development of the DigiFikile Learning Management System as part of the university's Work Integrated Learning programme, gaining practical exposure to software development, business analysis, software testing and collaborative project management.",
  duties: [
    'Participated in requirements gathering and requirements validation',
    'Evaluated problem statements and contributed to business analysis documentation',
    'Developed activity diagrams, data flow diagrams and functional decomposition diagrams',
    'Assisted in defining functional requirements, user stories and acceptance criteria',
    'Developed a formal software test strategy and designed functional test cases',
    'Took part in system, integration and user acceptance testing',
    'Performed regression testing and documented defects and test outcomes',
    'Participated in Agile/Scrum ceremonies: daily stand-ups, sprint planning, reviews and retrospectives',
    'Collaborated with developers, business analysts and other team members',
  ],
  env: ['Two-week sprints', 'Daily stand-ups (Mon–Fri)', 'Friday retrospectives', 'Product Owner meetings', 'Microsoft Planner', 'Show-and-tell presentations'],
}
export const projects = [
  { title: 'DigiFikile Learning Management System', category: 'Information Systems · Business Analysis · Testing',
    desc: 'A Learning Management System concept supporting learners, training providers, employers, moderators, administrators and funders, covering learner, programme and course management, learning delivery and progress monitoring.',
    problem: 'Identifying learners who may be falling behind and supporting recommendations and notifications.',
    contribution: ['Business requirements analysis and problem statement evaluation', 'Functional requirements, user stories and acceptance criteria', 'Activity diagrams, data flow diagrams, functional decomposition and user journey analysis', 'AI-related functional requirements', 'Test strategy, functional test cases, system, integration, UAT and regression testing'],
    tools: ['Agile / Scrum', 'Microsoft Planner', 'UML'], note: 'Multidisciplinary team of Informatics, Computer Science, IT and Multimedia students.' },
  { title: 'Soshanguve Fresh Veg Mini-Market POS', category: 'Business Systems Analysis · POS · UI Design',
    desc: 'A system modernisation concept and prototype for a local fresh produce mini-market through a Point of Sale system.',
    problem: 'Understanding mini-market operations and translating them into a practical information-system solution.',
    contribution: ['Business-focused problem analysis', 'Identification of business requirements', 'Understanding of retail operational processes', 'POS solution concept', 'UI and prototype design'],
    tools: ['Figma'], note: 'Concept and prototype, not a deployed production system.' },
  { title: 'WaterGrid Intelligence', category: 'Artificial Intelligence · Water Management',
    desc: 'A water-related technology solution concept developed during TUT AI Week, exploring how intelligent information systems could support water service management and decision-making.',
    problem: 'Supporting water-related service management and decision-making.',
    contribution: ['Served as Scrum Master', 'Contributed to the Business Analysis component', 'Supported team coordination', 'Helped structure the proposed solution'], tools: ['Scrum', 'Business Analysis'], note: 'Solution concept.' },
  { title: 'KFC Add Hope MVP', category: 'Innovation · Product Development · Hackathon', badge: 'Second Place',
    desc: 'A team-based minimum viable product developed for the KFC Add Hope challenge.',
    problem: 'The KFC Add Hope challenge brief.',
    contribution: ['Team member on the MVP that placed second'], tools: ['Team MVP'], note: 'Second Place.' },
  { title: 'Smart Outage', category: 'Technology Innovation · Service Management',
    desc: 'A water-outage-related solution concept developed during a hackathon, focused on the operational workflow between dispatchers and technicians.',
    problem: 'Coordinating dispatchers and technicians when outages occur.',
    contribution: ['Presented the Dispatcher and Technician components of the proposed solution'], tools: ['Workflow design'], note: 'Solution concept.' },
  { title: 'OpportunityHub', category: 'Artificial Intelligence · Opportunity Matching',
    desc: 'An AI-powered opportunity-matching solution concept.', problem: 'Matching people with relevant opportunities.',
    contribution: ['Innovation project concept'], tools: ['AI concept'], note: 'Concept only; not deployed.' },
]
export const education = {
  qualification: 'Diploma in Informatics (Information and Communication Technology)',
  school: 'Tshwane University of Technology (TUT)', faculty: 'Faculty of Information and Communication Technology',
  status: 'Academic component completed; awaiting completion documentation and graduation formalities.',
  future: 'Interested in progressing to an Advanced Diploma in Informatics (future academic goal).',
}
export const achievements = [
  { title: 'Huawei ICT Competition', tag: 'Regional Finalist · Cloud Track', featured: true, text: 'Represented Tshwane University of Technology and South Africa at the regional finals, strengthening my exposure to cloud computing and Huawei cloud technologies.' },
  { title: 'KFC Add Hope Challenge', tag: 'Second Place · MVP', text: 'Part of a team project that achieved second place in the KFC Add Hope challenge.' },
]
export const learning = [
  { title: 'Huawei Cloud Service Computing (Micro Certificate topics)', items: ['ECS', 'VPC', 'Auto Scaling', 'BMS', 'IAM', 'CIDR & Subnetting', 'Routing'] },
  { title: 'AWS learning exposure', items: ['Intro to Generative AI', 'Cloud Quest: Cloud Practitioner', 'S3', 'Route 53', 'CloudFront', 'Auto Scaling'] },
]
