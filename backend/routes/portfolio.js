const express = require('express');
const router = express.Router();

// Static portfolio data — edit here to update your site
router.get('/', (req, res) => {
  res.json({
    personal: {
      name: 'Avinash Kotavenuka',
      title: 'Full-Stack Developer & ERP Systems Engineer',
      tagline: 'Architecting enterprise-grade systems from ground up.',
      email: '23eg105a30@anurag.edu.in',
      phone: '+91 9390684450',
      location: 'Hyderabad, Telangana',
      linkedin: 'https://linkedin.com/in/avinashkotavenuka7',
      github: 'https://github.com/AvinashKotavenuka',
      batch: '2027',
      cgpa: '8.49'
    },
    skills: {
      erp: ['ERP Systems Design', 'Business Process Mapping', 'Workflow Design', 'Role-Based Systems', 'Modular Architecture'],
      languages: ['Python', 'Java', 'JavaScript', 'C++', 'SQL'],
      backend: ['Node.js', 'REST APIs', 'Express.js'],
      frontend: ['Angular', 'React.js', 'TypeScript', 'HTML5', 'CSS3'],
      databases: ['PostgreSQL', 'MongoDB'],
      cloud: ['AWS (Data Engineering)', 'Git', 'GitHub'],
      core: ['DSA', 'OOP', 'DBMS', 'Operating Systems', 'Computer Networks', 'SDLC', 'Agile']
    },
    experience: [
      {
        role: 'Full-Stack Development Intern',
        company: 'Infosys Springboard',
        duration: 'Sep 2025 – Nov 2025',
        type: 'Remote',
        points: [
          'Designed and delivered a business workflow portal handling structured user interactions, role-based access, and multi-module data management for 200+ users.',
          'Improved operational efficiency across modules by streamlining process flows in a multi-role enterprise-style application.',
          'Collaborated within Agile delivery cycles, contributing to structured, iterative development aligned with real-world business timelines.'
        ]
      },
      {
        role: 'Data Engineering Intern',
        company: 'Edu Skills – AWS Academy (AICTE)',
        duration: 'Jul 2024 – Sep 2024',
        type: 'Remote',
        points: [
          'Built data ingestion pipelines processing 100,000+ records, enabling structured business analytics and supporting management reporting workflows.',
          'Designed normalized data schemas to improve data integrity and query performance, enhancing reliability of business reporting across use-cases.',
          'Collaborated in a remote development environment using structured version control, ensuring reliable and organized delivery.'
        ]
      }
    ],
    projects: [
      {
        title: 'ERP Inventory & HR Management System',
        stack: ['Angular', 'Node.js', 'PostgreSQL', 'REST APIs'],
        description: 'A full-scale modular ERP system built from scratch — covering inventory lifecycle management, HR workflows, role-based access control for Admin, Manager, and Employee personas. Features a live KPI analytics dashboard that turns raw operational data into actionable business intelligence. Designed to mirror how real-world SAP-style enterprise systems structure data flows and business logic.',
        highlights: ['Role-Based Access Control', 'Live KPI Dashboard', 'SDLC End-to-End', 'Modular Architecture']
      },
      {
        title: 'CareerCraft – Placement Preparation Platform',
        stack: ['Python', 'Node.js', 'NLP', 'REST APIs'],
        description: 'An intelligent career prep ecosystem that goes beyond static resources. CareerCraft scores resumes using NLP, runs adaptive mock interview simulations, and generates personalised skill roadmaps for users. Adopted by 50+ peers, the platform was built and owned end-to-end — from requirement analysis to deployment — demonstrating full project lifecycle ownership.',
        highlights: ['NLP Resume Scoring', 'Mock Interview Engine', 'Skill Roadmap Generator', '50+ Users']
      },
      {
        title: 'TrekNova – Tourism Booking Portal',
        stack: ['Angular', 'TypeScript', 'REST APIs'],
        description: 'A multi-module tourism booking portal with seamless authentication flows, dynamic itinerary management, and role-based user dashboards for travelers and admins. Delivered as the capstone project of the Infosys Springboard internship, TrekNova scaled to 200+ users and showcased real-world enterprise delivery under Agile constraints.',
        highlights: ['Multi-Role Workflows', '200+ Users', 'Infosys Internship', 'Agile Delivery']
      }
    ],
    education: [
      {
        degree: 'B.Tech – Computer Science and Engineering',
        institution: 'Anurag University, Hyderabad',
        duration: '2023 – 2027',
        score: 'CGPA: 8.49/10',
        note: 'No History of Arrears'
      },
      {
        degree: 'Class XII – Board of Intermediate Education',
        institution: 'Narayana Junior College, Hyderabad',
        duration: '2021 – 2023',
        score: '98%'
      },
      {
        degree: 'Class X – Board of Secondary Education',
        institution: 'Narayana School, Nalgonda',
        duration: '2020 – 2021',
        score: '100%'
      }
    ],
    certifications: [
      { title: 'AWS Academy Data Engineering', issuer: 'AICTE Approved', year: '2024' },
      { title: 'Full-Stack Development Internship', issuer: 'Infosys Springboard', year: '2025' },
      { title: 'Hack Verse Hackathon', issuer: 'Delivered full-stack in 48 hours', year: '' },
      { title: 'Hack Vega – Bright Star of Tech Brilliance', issuer: 'Competitive Technical Recognition', year: '' },
      { title: 'Visionova – Industry Panel Presentation', issuer: 'Enterprise Analytics Demo', year: '' }
    ]
  });
});

module.exports = router;
