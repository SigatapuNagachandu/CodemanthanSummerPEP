import mongoose from 'mongoose';
import dotenv from 'dotenv';
import connectDB from './config/db.js';

import User from './models/User.js';
import Hackathon from './models/Hackathon.js';
import Team from './models/Team.js';
import Registration from './models/Registration.js';
import Submission from './models/Submission.js';
import Review from './models/Review.js';

dotenv.config();

const importData = async () => {
  try {
    await connectDB();

    console.log('🔄 Cleaning old database collections...');
    await User.deleteMany();
    await Hackathon.deleteMany();
    await Team.deleteMany();
    await Registration.deleteMany();
    await Submission.deleteMany();
    await Review.deleteMany();

    console.log('🌱 Creating demo user accounts...');
    const users = await User.create([
      {
        name: 'Alex Rivera',
        email: 'candidate@codemanthan.com',
        password: 'password123',
        role: 'participant',
        avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80',
        bio: 'Full-stack builder & algorithm enthusiast. Verified compliance clear.',
        skills: ['React', 'Node.js', 'Python', 'Tailwind CSS', 'Agentic AI'],
        github: 'https://github.com/alexrivera-demo',
        linkedin: 'https://linkedin.com/in/alexrivera-demo',
      },
      {
        name: 'Dr. Sophia Carter',
        email: 'organizer@codemanthan.com',
        password: 'password123',
        role: 'organizer',
        avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=150&auto=format&fit=crop&q=80',
        bio: 'Principal AI Screening Architect at CodeManthan. Managing global hackathons & algorithmic assessments.',
        skills: ['Event Strategy', 'AI Screening', 'Algorithmic Auditing'],
      },
      {
        name: 'Marcus Vance',
        email: 'judge@codemanthan.com',
        password: 'password123',
        role: 'judge',
        avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80',
        bio: 'Senior Algorithmic Auditor & Sandbox Security Lead. Prototyping zero-exploit evaluation criteria.',
        skills: ['Security Audits', 'Code Quality', 'System Architecture'],
      },
      {
        name: 'System Administrator',
        email: 'admin@codemanthan.com',
        password: 'password123',
        role: 'admin',
        avatar: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=150&auto=format&fit=crop&q=80',
        bio: 'Platform Security Gatekeeper. Overseeing complete CodeManthan platform infrastructure.',
        skills: ['Infrastructure', 'Security Gates', 'RBAC Control'],
      },
      {
        name: 'Elena Rostova',
        email: 'elena@codemanthan.com',
        password: 'password123',
        role: 'participant',
        avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&auto=format&fit=crop&q=80',
        bio: 'Web3 developer & blockchain security analyst.',
        skills: ['Solidity', 'Rust', 'Next.js', 'MongoDB'],
      },
    ]);

    const alex = users[0];
    const sophia = users[1];
    const marcus = users[2];
    const elena = users[4];

    console.log('🏆 Creating hackathon events...');
    const hackathons = await Hackathon.create([
      {
        title: 'AI Screening & Algorithmic Round',
        description: '60 MIN • 5 QS. Evaluate core functions in Python, JS, and C++. Sandbox code compilation directly against functional tests in real time.',
        theme: 'Agentic AI & Algorithmic Assessments',
        mode: 'Online',
        venue: 'CodeManthan Sandbox Hub',
        startDate: new Date('2026-05-20'),
        endDate: new Date('2026-06-20'),
        registrationDeadline: new Date('2026-06-15'),
        prizePool: '$10,000 in Grants + Verified Proctored Cert',
        maxTeamSize: 4,
        organizer: sophia._id,
        assignedJudges: [marcus._id],
        status: 'Ongoing',
        judgingCriteria: [
          { name: 'Algorithmic Complexity & Speed', weight: 30, description: 'Time and space complexity of submitted code.' },
          { name: 'Monaco Sandbox Security', weight: 25, description: 'Absence of unauthorized network calls or exploits.' },
          { name: 'Code Quality & Cleanliness', weight: 25, description: 'Modular structure, comments, and readability.' },
          { name: 'Test Case Coverage', weight: 20, description: 'Passing edge cases in automated audit logs.' },
        ],
      },
      {
        title: 'Global HackAI 2026',
        description: 'THE PREMIER INTERNATIONAL HACKATHON DESIGNED TO PUSH THE BOUNDARIES OF AGENTIC AI, LARGE LANGUAGE MODEL FINE-TUNING, AND ROBUST FULL-STACK WEB DEVELOPMENT.',
        theme: 'Agentic AI & Large Language Models',
        mode: 'Online',
        venue: 'Global Virtual Sandbox',
        startDate: new Date('2026-05-29'),
        endDate: new Date('2026-06-05'),
        registrationDeadline: new Date('2026-05-28'),
        prizePool: '$50,000 Global Innovation Fund',
        maxTeamSize: 5,
        organizer: sophia._id,
        assignedJudges: [marcus._id],
        status: 'Registration Open',
      },
      {
        title: 'Global Hackathon JJJ',
        description: 'International hackathon fostering cross-border engineering teams and rapid prototype creation.',
        theme: 'Cross-platform Engineering',
        mode: 'Online',
        venue: 'CodeManthan Global Hub',
        startDate: new Date('2026-05-28'),
        endDate: new Date('2026-06-02'),
        registrationDeadline: new Date('2026-05-27'),
        prizePool: '$25,000 Prize Pool',
        maxTeamSize: 4,
        organizer: sophia._id,
        status: 'Registration Open',
      },
      {
        title: 'Web3 Zero-Knowledge Defense Hack',
        description: 'Build decentralized verification gates and privacy-preserving smart contracts using zero-knowledge cryptography.',
        theme: 'Web3 & Cybersecurity',
        mode: 'Hybrid',
        venue: 'San Francisco Cyber Center + Online Sandbox',
        startDate: new Date('2026-07-01'),
        endDate: new Date('2026-07-15'),
        registrationDeadline: new Date('2026-06-28'),
        prizePool: '$75,000 in ETH & Security Audit Grants',
        maxTeamSize: 4,
        organizer: sophia._id,
        assignedJudges: [marcus._id],
        status: 'Upcoming',
      },
    ]);

    const aiScreening = hackathons[0];
    const hackAi2026 = hackathons[1];

    console.log('🤝 Forming teams & registering participants...');
    const team1 = await Team.create({
      name: 'Quantum Agents',
      hackathon: aiScreening._id,
      leader: alex._id,
      members: [alex._id, elena._id],
      inviteCode: 'QAGENT',
    });

    await Registration.create([
      {
        hackathon: aiScreening._id,
        participant: alex._id,
        team: team1._id,
        status: 'Approved',
      },
      {
        hackathon: aiScreening._id,
        participant: elena._id,
        team: team1._id,
        status: 'Approved',
      },
      {
        hackathon: hackAi2026._id,
        participant: alex._id,
        status: 'Approved',
      },
    ]);

    console.log('📦 Creating demo project submissions...');
    const sub1 = await Submission.create({
      projectName: 'CodeManthan Real-time AI Proctor Engine',
      problemStatement: 'Existing online screenings suffer from tab-switching exploits, AI copy-pasting, and lack of real-time sandbox verification.',
      solution: 'An integrated Monaco Code Renderer with snapshot audits, webcam proctor simulation, and structural security locks.',
      description: 'Built with React 18, Node.js, and automated audit grading. Tracks lost frames, disables copy-paste modals, and logs security infractions in real time with 100% trust score.',
      githubRepo: 'https://github.com/codemanthan-demo/ai-proctor-engine',
      liveDemoUrl: 'https://codemanthan.vercel.app',
      techStack: ['React', 'Node.js', 'MongoDB', 'Express', 'Monaco Editor', 'Tailwind CSS'],
      presentationPdf: 'https://codemanthan.com/docs/proctor-architecture.pdf',
      demoVideoLink: 'https://youtube.com/watch?v=demo_codemanthan',
      team: team1._id,
      hackathon: aiScreening._id,
      submittedBy: alex._id,
      status: 'Approved',
      averageScore: 94.5,
      reviewCount: 1,
    });

    console.log('⭐ Adding judge evaluation scorecard...');
    await Review.create({
      submission: sub1._id,
      judge: marcus._id,
      hackathon: aiScreening._id,
      scores: [
        { criterionName: 'Algorithmic Complexity & Speed', marksAwarded: 29, maxMarks: 30 },
        { criterionName: 'Monaco Sandbox Security', marksAwarded: 24, maxMarks: 25 },
        { criterionName: 'Code Quality & Cleanliness', marksAwarded: 23, maxMarks: 25 },
        { criterionName: 'Test Case Coverage', marksAwarded: 18.5, maxMarks: 20 },
      ],
      totalScore: 94.5,
      feedback: 'Outstanding algorithmic architecture and flawless sandbox security lock execution! Verified clear.',
    });

    console.log('✅ [CodeManthan Seed] Database populated successfully!');
    console.log('====================================================');
    console.log('🔐 INSTANT DEMO LOGIN CREDENTIALS (Password: password123)');
    console.log('1. Candidate / Participant : candidate@codemanthan.com (Alex Rivera)');
    console.log('2. Organizer               : organizer@codemanthan.com (Dr. Sophia Carter)');
    console.log('3. Judge / Proctor         : judge@codemanthan.com (Marcus Vance)');
    console.log('4. Administrator           : admin@codemanthan.com');
    console.log('====================================================');

    process.exit(0);
  } catch (error) {
    console.error(`❌ Error seeding database: ${error.message}`);
    process.exit(1);
  }
};

importData();
