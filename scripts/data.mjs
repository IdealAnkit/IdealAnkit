// The words and numbers inside the pictures. After a change here, run: node scripts/graphics.mjs assets

// [name on the window, logo]
export const skills = [
  { id: 'ai', title: 'Generative AI', color: '#1b3fa0', items: [['RAG', 'rag'], ['AI agents', 'agent'], ['Tool calling', 'tool'], ['Gemini', 'googlegemini'], ['LangChain', 'langchain'], ['LangGraph', 'langgraph'], ['pgvector', 'vector'], ['Whisper', 'wave']] },
  { id: 'backend', title: 'Backend and APIs', color: '#7a1c2e', items: [['Python', 'python'], ['FastAPI', 'fastapi'], ['Node.js', 'nodedotjs'], ['Express', 'express'], ['WebSockets', 'socket'], ['Streaming', 'stream'], ['JWT', 'jsonwebtokens'], ['Microservices', 'micro']] },
  { id: 'apps', title: 'Web and mobile', color: '#0b6b4f', items: [['React', 'react'], ['React Native', 'react'], ['TypeScript', 'typescript'], ['JavaScript', 'javascript'], ['Tailwind', 'tailwindcss'], ['React Flow', 'flow'], ['Expo', 'expo'], ['Astro', 'astro']] },
  { id: 'ml', title: 'Machine learning', color: '#a8570f', items: [['PyTorch', 'pytorch'], ['TensorFlow', 'tensorflow'], ['scikit-learn', 'scikitlearn'], ['OpenCV', 'opencv'], ['YOLOv8', 'yolo'], ['FaceNet', 'face'], ['pandas', 'pandas'], ['NumPy', 'numpy']] },
  { id: 'data', title: 'Databases', color: '#5b2a86', items: [['PostgreSQL', 'postgresql'], ['MongoDB', 'mongodb'], ['MySQL', 'mysql'], ['SQLite', 'sqlite'], ['SQL', 'sql'], ['Neon', 'neon']] },
  { id: 'deploy', title: 'Deployment', color: '#b3301a', items: [['Docker', 'docker'], ['AWS', 'aws'], ['Ubuntu', 'ubuntu'], ['Nginx', 'nginx'], ['Actions', 'githubactions'], ['Vercel', 'vercel'], ['Render', 'render'], ['Git', 'git']] },
];

// [when, big line, small line]
export const route = [
  ['Nov 2022', 'Started B.Tech', 'Computer Science'],
  ['Oct 2024', 'Top 1% in Java', 'NPTEL, IIT Kharagpur'],
  ['Jun 2025', 'Full-stack training', 'NIELIT Patna'],
  ['Dec 2025', 'Technical Intern', 'Government of Bihar'],
  ['May 2026', 'Graduated', 'CGPA 8.79'],
  ['Jun 2026', 'Software Developer', 'Pashupatastra Solutions'],
];

// Copied by hand from leetcode.com/u/IdealAnkit. active = active days in the year that ends on the checked date.
export const leetcode = { easy: 220, medium: 474, hard: 181, streak: 570, active: 365, checked: '2026-12-27' };
export const live = 5; // projects anyone can open and use
export const certificates = 26; // on idealankit.me with a link to the proof
export const typed = ['Web apps people can use', 'Mobile apps in React Native', 'APIs with FastAPI and Node.js', 'AI that shows its sources', 'Sites that stay online'];
export const buttons = [['Portfolio', 'site'], ['LinkedIn', 'linkedin'], ['LeetCode', 'leetcode'], ['Email', 'gmail']];
